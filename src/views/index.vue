<template>
    <v-container>
        <v-row>
            <v-col>
                <h3>탄소배출 대시보드</h3>
                
            </v-col>
            <v-col>
                <h3>월별 배출량</h3>
            </v-col>
        </v-row>
        <v-row>
            <h3>배출 및 감독원</h3>
            </v-row>
            <v-row>
            <v-tabs color="#2926B4">
                <v-tab>All Transactions</v-tab>
                <v-tab>주요 배출원</v-tab>
                <v-tab>주요 감축 솔루션</v-tab>
            </v-tabs>
            </v-row>
            <v-row>
                <v-data-table :headers="headers" :items="transactions">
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

export default {
  data() {
    return {
      headers: [
        { text: 'Description', value: 'description' },
        { text: 'Transaction ID', value: 'transaction_id' },
        { text: 'Type', value: 'type' },
        { text: 'Date', value: 'date' },
        { text: 'Amount', value: 'amount' },
        { text: '상세 데이터', value: 'actions', sortable: false },
      ],
      transactions: [],
    }
  },
  created() {
    this.fetchData();
  },
  methods: {
    fetchData() {
      axios.get('http://localhost:3000/api/transactions')
        .then(response => {
          this.transactions = response.data;
        })
        .catch(error => {
          console.error('There was an error!', error);
        });
    },
    download(id) {
      // 다운로드 로직 구현
      console.log(`Download item with id: ${id}`);
    }
  }
}
</script>

<style>
.text--red {
  color: red;
}
.text--green {
  color: green;
}
</style>


