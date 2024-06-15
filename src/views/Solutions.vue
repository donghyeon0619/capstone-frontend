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
export default {
  data() {
    return {
      accessToken: null, // Access token variable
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
    this.accessToken = localStorage.getItem('token'); // Retrieve token from localStorage

    // Fetch paid data with authorization header
    this.$http.get('/api/data/paid', {
      headers: {
        Authorization: `Bearer ${this.accessToken}`
      }
    }).then(response => {
      this.paidItems = response.data.data;
    }).catch(error => {
      console.error('Error fetching paid data:', error);
    });

    // Fetch unpaid data with authorization header
    this.$http.get('/api/data/unpaid', {
      headers: {
        Authorization: `Bearer ${this.accessToken}`
      }
    }).then(response => {
      this.unpaidItems = response.data.data;
    }).catch(error => {
      console.error('Error fetching unpaid data:', error);
    });
  },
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
