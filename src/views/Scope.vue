<template>
  <v-container>
    <br>
    <h3>활성 배출원 Overview</h3>
    <br>
    <v-tabs v-model="tab" color="#2926B4">
      <v-tab value="one">Scope1</v-tab>
      <v-tab value="two">Scope2</v-tab>
    </v-tabs>
    <v-tabs-items v-model="tab">
      <v-tab-item value="one">
        
          <v-row>
            <v-btn-toggle v-model="toggle" color="#2926B4" mandatory>
              <v-btn value="이동연소"><v-icon left>mdi-car</v-icon>이동연소</v-btn>
              <v-btn value="고정연소"><v-icon left>mdi-cog</v-icon>고정연소</v-btn>
              <v-btn value="공정배출"><v-icon left>mdi-recycle</v-icon>공정배출</v-btn>
              <v-btn value="탈루배출"><v-icon left>mdi-cloud-upload</v-icon>탈루배출</v-btn>
              <v-btn value="폐기물"><v-icon left>mdi-trash-can</v-icon>폐기물</v-btn>
            </v-btn-toggle>
          </v-row>
          <br>
          <v-data-table :headers="headers" :items="records"></v-data-table>
        
      </v-tab-item>
      <v-tab-item value="two">
          <v-row>
            <v-btn-toggle v-model="toggle" color="#2926B4" mandatory>
              <v-btn value="전력사용"><v-icon left>mdi-factory</v-icon>전력사용</v-btn>
            </v-btn-toggle>
          </v-row>
          <br>
          <v-data-table :headers="headers" :items="records"></v-data-table>
        
      </v-tab-item>
    </v-tabs-items>
  </v-container>
</template>

<script>
import axios from 'axios';

export default {
  data: () => ({
    tab: 'one', // 기본적으로 첫 번째 탭을 선택하도록 설정
    toggle: '이동연소', // 기본적으로 첫 번째 버튼을 선택하도록 설정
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
        .get('http://localhost:8080/api/records') // 호출 주소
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
