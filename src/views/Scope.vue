<template>
    <v-container>
      <v-row>
        <v-col>
          <h3>활성 배출원 Overview</h3>
        <div>
        <v-tabs
        v-model="tab"
        align-tabs="center"
        color="#2926B4"
        >
        <v-tab :value="1">scope-1</v-tab>
        <v-tab :value="2">scope-2</v-tab>
        </v-tabs>
        </div>

        <div>
            <v-btn color="#2926B4" dark>
                <v-icon left>mdi-car</v-icon>
                이동연소
            </v-btn>
            <v-btn color="#2926B4" dark>
                <v-icon left>mdi-cog</v-icon>
                고정연소
            </v-btn>
            <v-btn color="#2926B4" dark>
                <v-icon left>mdi-recycle</v-icon>
                공정배출
            </v-btn>
            <v-btn color="#2926B4" dark>
                <v-icon left>mdi-cloud-upload</v-icon>
                탈루배출
            </v-btn>
            <v-btn color="#2926B4" dark>
                <v-icon left>mdi-trash-can</v-icon>
                폐기물
            </v-btn>
            
        </div>

        <v-data-table
        :headers="headers"
        :items="desserts"
        hide-default-footer
        hide-default-header
        ></v-data-table>
        </v-col>
      </v-row>
    </v-container>
    
  </template>

<script>
export default {
  data: () => ({
    tab: null,
  }),
}
</script>
