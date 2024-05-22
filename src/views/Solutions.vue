<template>
    <v-container>
      <v-expansion-panels>
        <v-expansion-panel>
          <v-expansion-panel-header>
            <span>Paid</span>
          </v-expansion-panel-header>
          <v-expansion-panel-content>
            <v-data-table :headers="headers" :items="items" class="elevation-1">
              <template v-slot:item.image="{ item }">
                <v-img :src="item.image" max-width="75" max-height="75"></v-img>
              </template>
              <template v-slot:footer>
                <td colspan="2">총계</td>
                <td>{{ totalParticipation }}</td>
                <td>{{ totalNetZero }}</td>
                <td></td>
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
            <v-data-table :headers="headers" :items="items" class="elevation-1">
              <template v-slot:item.image="{ item }">
                <v-img :src="item.image" max-width="75" max-height="75"></v-img>
              </template>
              <template v-slot:footer>
                <td colspan="2">총계</td>
                <td>{{ totalParticipation }}</td>
                <td>{{ totalNetZero }}</td>
                <td></td>
              </template>
            </v-data-table>
          </v-expansion-panel-content>
        </v-expansion-panel>
      </v-expansion-panels>
    </v-container>
  </template>
  
  <script>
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
        items: [], // 백엔드에서 데이터를 불러와서 여기에 저장
      };
    },
    computed: {
      totalParticipation() {
        return this.items.reduce((sum, item) => sum + item.participation, 0);
      },
      totalNetZero() {
        return this.items.reduce((sum, item) => sum + item.netZeroPoint, 0);
      },
    },
    mounted() {
      // 백엔드에서 데이터를 불러오는 로직을 구현
      // this.$http.get('/api/data').then(response => {
      //   this.items = response.data;
      // });
    },
  };
  </script>
  
  <style scoped>
  .elevation-1 {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12),
      0 1px 2px rgba(0, 0, 0, 0.24);
  }
  </style>
  