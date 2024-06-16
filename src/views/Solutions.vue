<template>
  <v-container>
    <v-expansion-panels>
      <v-expansion-panel>
        <v-expansion-panel-header>
          <span>Paid</span>
        </v-expansion-panel-header>
        <v-expansion-panel-content>
          <v-data-table :headers="headers" :items="paidItems" class="elevation-1">
            <template v-slot:item.image="{ item }">
              <v-img :src="item.image" max-width="75" max-height="75"></v-img>
            </template>
            <template v-slot:footer>
              <tr>
                <td colspan="2" class="text-right">합계(참여자/NET-ZERO)</td>
                <td>{{ totalPaidParticipation }}</td>
                <td>{{ totalPaidNetZero }}</td>
                <td></td>
              </tr>
            </template>
          </v-data-table>
        </v-expansion-panel-content>
      </v-expansion-panel>
    </v-expansion-panels>
    <br>
    <v-expansion-panels>
      <v-expansion-panel>
        <v-expansion-panel-header>
          <span>Unpaid</span>
        </v-expansion-panel-header>
        <v-expansion-panel-content>
          <v-data-table :headers="headers" :items="unpaidItems" class="elevation-1">
            <template v-slot:item.image="{ item }">
              <v-img :src="item.image" max-width="75" max-height="75"></v-img>
            </template>
            <template v-slot:footer>
              <tr>
                <td colspan="2" class="text-right">합계(참여자/NET-ZERO)</td>
                <td>{{ totalUnpaidParticipation }}</td>
                <td>{{ totalUnpaidNetZero }}</td>
                <td></td>
              </tr>
            </template>
          </v-data-table>
        </v-expansion-panel-content>
      </v-expansion-panel>
    </v-expansion-panels>
  </v-container>
</template>

<script>
import axios from 'axios';
import firebase from 'firebase/app';
import 'firebase/auth';

export default {
  data() {
    return {
      headers: [
        { text: 'Image', value: 'image' },
        { text: 'Access Code', value: 'accessCode' },
        { text: '참여자 수', value: 'participation' },
        { text: 'NET-ZERO Point', value: 'netZeroPoint' },
        { text: '운영기간', value: 'operationPeriod' },
      ],
      paidItems: [],
      unpaidItems: [],
    };
  },
  computed: {
    totalPaidParticipation() {
      return this.paidItems.reduce((sum, item) => sum + item.participation, 0);
    },
    totalPaidNetZero() {
      return this.paidItems.reduce((sum, item) => sum + item.netZeroPoint, 0);
    },
    totalUnpaidParticipation() {
      return this.unpaidItems.reduce((sum, item) => sum + item.participation, 0);
    },
    totalUnpaidNetZero() {
      return this.unpaidItems.reduce((sum, item) => sum + item.netZeroPoint, 0);
    },
  },
  mounted() {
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

      this.fetchPaidItems(token);
      this.fetchUnpaidItems(token);
    },
    fetchPaidItems(token) {
      axios.get('/api/data/paid', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then(response => {
        this.paidItems = response.data.data;
      })
      .catch(error => {
        console.error('Error fetching paid data:', error);
      });
    },
    fetchUnpaidItems(token) {
      axios.get('/api/data/unpaid', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then(response => {
        this.unpaidItems = response.data.data;
      })
      .catch(error => {
        console.error('Error fetching unpaid data:', error);
      });
    }
  }
};
</script>

<style scoped>
.elevation-1 {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
}

td[colspan="2"] {
  padding-right: 16px;
}

td:not([colspan="2"]) {
  padding-left: 16px;
}
</style>
