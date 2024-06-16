<template>
  <v-container>
    <v-row>
      <v-col>
        <h3>탄소배출 대시보드</h3>
        <v-card color="gradient-card-one" class="mb-4">
          <v-card-text>
            <div>
              <h3>총 배출량(tCO₂e)</h3>
              <p>{{ emissions.total }}</p>
            </div>
            <div>
              <p>Scope 1: {{ emissions.scope1 }}</p>
              <p>Scope 2: {{ emissions.scope2 }}</p>
              <p>Scope 3: {{ emissions.scope3 }}</p>
            </div>
          </v-card-text>
        </v-card>
        <v-card color="gradient-card-two">
          <v-card-text>
            <div>
              <h3>총 감축량(tCO₂e)</h3>
              <p>{{ reductions.total }}</p>
            </div>
            <div>
              <p>Scope 1: {{ reductions.scope1 }}</p>
              <p>Scope 2: {{ reductions.scope2 }}</p>
              <p>Scope 3: {{ reductions.scope3 }}</p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col>
        <h3>월별 배출량</h3>
        <v-card color="white">
          <v-card-text>
            <monthly-emissions-chart :emissionsData="filteredMonthlyEmissions" />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    <v-row>
      <h3>배출 및 감독원</h3>
    </v-row>
    <v-row>
      <v-tabs v-model="activeTab" color="#2926B4">
        <v-tab>All Transactions</v-tab>
        <v-tab>주요 배출원</v-tab>
        <v-tab>주요 감축 솔루션</v-tab>
      </v-tabs>
    </v-row>
    <v-row>
      <v-data-table v-if="activeTab === 0" :headers="headers" :items="transactions">
        <template v-slot:item.amount="{ item }">
          <span :class="{'text--red': item.amount > 0, 'text--green': item.amount < 0}">
            {{ item.amount }}
          </span>
        </template>
        <template v-slot:item.actions="{ item }">
          <v-btn icon @click="download(item.id)">
            <v-icon>mdi-download</v-icon>
          </v-btn>
        </template>
      </v-data-table>
      <v-data-table v-else-if="activeTab === 1" :headers="headers" :items="emissionSources">
        <template v-slot:item.amount="{ item }">
          <span :class="{'text--red': item.amount > 0, 'text--green': item.amount < 0}">
            {{ item.amount }}
          </span>
        </template>
        <template v-slot:item.actions="{ item }">
          <v-btn icon @click="download(item.id)">
            <v-icon>mdi-download</v-icon>
          </v-btn>
        </template>
      </v-data-table>
      <v-data-table v-else-if="activeTab === 2" :headers="headers" :items="reductionSolutions">
        <template v-slot:item.amount="{ item }">
          <span :class="{'text--red': item.amount > 0, 'text--green': item.amount < 0}">
            {{ item.amount }}
          </span>
        </template>
        <template v-slot:item.actions="{ item }">
          <v-btn icon @click="download(item.id)">
            <v-icon>mdi-download</v-icon>
          </v-btn>
        </template>
      </v-data-table>
    </v-row>
  </v-container>
</template>

<script>
import axios from 'axios';
import firebase from 'firebase/app';
import 'firebase/auth';
import MonthlyEmissionsChart from './MonthlyEmissionsChart.vue';

export default {
  components: {
    MonthlyEmissionsChart
  },
  data() {
    return {
      activeTab: 0,
      accessToken: null,
      headers: [
        { text: 'Description', value: 'description' },
        { text: 'Transaction ID', value: 'transaction_id' },
        { text: 'Type', value: 'type' },
        { text: 'Date', value: 'date' },
        { text: 'Amount', value: 'amount' },
        { text: '상세 데이터', value: 'actions', sortable: false },
      ],
      transactions: [],
      emissionSources: [],
      reductionSolutions: [],
      emissions: {
        total: 0,
        scope1: 0,
        scope2: 0,
        scope3: 0
      },
      reductions: {
        total: 0,
        scope1: 0,
        scope2: 0,
        scope3: 0
      },
      monthlyEmissions: {}
    };
  },
  computed: {
    filteredMonthlyEmissions() {
      const currentDate = new Date();
      const currentMonth = currentDate.getMonth();
      const currentYear = currentDate.getFullYear();
      
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      let result = {};
      
      for (let i = 0; i < 6; i++) {
        const monthIndex = (currentMonth - i + 12) % 12;
        const yearOffset = (currentMonth - i) < 0 ? -1 : 0;
        const monthYear = `${months[monthIndex]} ${currentYear + yearOffset}`;
        result[monthYear] = this.monthlyEmissions[months[monthIndex]] || 0;
      }
      
      return result;
    }
  },
  created() {
    this.accessToken = localStorage.getItem('token');
    this.fetchData();
  },
  methods: {
    async getToken() {
      try {
        const user = firebase.auth().currentUser;
        if (user) {
          const token = await user.getIdToken(true);
          return token;
        } else {
          console.error('User not authenticated');
          return null;
        }
      } catch (error) {
        console.error('Error fetching token:', error);
        return null;
      }
    },
    async fetchData() {
      const token = await this.getToken();
      if (!token) return;

      this.fetchEmissionsData(token);
      this.fetchTransactions(token);
      this.fetchEmissionSources(token);
      this.fetchReductionSolutions(token);
    },
    fetchEmissionsData(token) {
      axios.get('http://localhost:8080/api/emissions', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
        .then(response => {
          this.emissions = response.data.data.emissions;
          this.reductions = response.data.data.reductions;
          this.monthlyEmissions = response.data.data.monthlyEmissions;
        })
        .catch(error => {
          console.error('There was an error fetching emissions data!', error);
        });
    },
    fetchTransactions(token) {
      axios.get('http://localhost:8080/api/transactions', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
        .then(response => {
          this.transactions = response.data.data;
        })
        .catch(error => {
          console.error('There was an error fetching transactions!', error);
        });
    },
    fetchEmissionSources(token) {
      axios.get('http://localhost:8080/api/emissionSources', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
        .then(response => {
          this.emissionSources = response.data.data;
        })
        .catch(error => {
          console.error('There was an error fetching emission sources!', error);
        });
    },
    fetchReductionSolutions(token) {
      axios.get('http://localhost:8080/api/reductionSolutions', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
        .then(response => {
          this.reductionSolutions = response.data.data;
        })
        .catch(error => {
          console.error('There was an error fetching reduction solutions!', error);
        });
    },
    download(id) {
      console.log(`Download item with id: ${id}`);
    }
  }
};
</script>

<style>
.gradient-card-one {
  background: linear-gradient(125deg, #ee0979, #e100ff, #2d0af0);
  color: white;
}

.gradient-card-two {
  background: linear-gradient(125deg, #31e77d, #96c93d, #2d0af0);
  color: white;
}
.mb-4 {
  margin-bottom: 1rem;
}
</style>
