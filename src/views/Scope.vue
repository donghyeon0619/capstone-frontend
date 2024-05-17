<template>
  <v-container>
    <br>
      <h3>활성 배출원 Overview</h3>
    <br>
      <v-tabs color="#2926B4">
        <v-tab>Scope1</v-tab>
        <v-tab>Scope2</v-tab>
      </v-tabs>
    <br>
    <v-row>
      <v-btn color="#2926B4" dark><v-icon left>mdi-car</v-icon>이동연소</v-btn>
      <v-btn color="#2926B4" dark><v-icon left>mdi-cog</v-icon>고정연소</v-btn>
      <v-btn color="#2926B4" dark><v-icon left>mdi-recycle</v-icon>공정배출</v-btn>
      <v-btn color="#2926B4" dark><v-icon left>mdi-cloud-upload</v-icon>탈루배출</v-btn>
      <v-btn color="#2926B4" dark><v-icon left>mdi-trash-can</v-icon>폐기물</v-btn>
    </v-row>
    <br>
    <v-data-table :headers="headers" :itmes="records"></v-data-table></v-container>
</template>

<script>
import axios from 'axios';

export default {
  data: () => ({
    tab: null,
    records: [],
    headers: [
      { text: '번호', value: 'number' },
      { text: '배출원명', value: 'source' },
      { text: '연료', value: 'fuel' },
      { text: '1월', value: 'jan' },
      { text: '2월', value: 'feb' },
      { text: '3월', value: 'mar' },
      { text: '4월', value: 'apr' },
      { text: '5월', value: 'may' },
      { text: '6월', value: 'jun' },
      { text: '7월', value: 'jul' },
      { text: '8월', value: 'aug' },
      { text: '9월', value: 'sep' },
      { text: '10월', value: 'oct' },
      { text: '11월', value: 'nov' },
      { text: '12월', value: 'dec' },
    ],
  }),

  mounted() {
    this.fetchRecords();
  },

  methods: {
    fetchRecords() {
      axios
        .get('http://localhost:8080/api/records') //호출 주소
        .then(response => {
          this.records = response.data;
        })
        .catch(error => {
          console.error('Error! : ', error);
        });
    },
  },
};
</script>
