<template>
    <v-container>
        <v-row>
            <v-col>
                <h1>ESG 컨설턴트 찾기</h1>
                <br>
                <v-row>
                    <v-text-field v-model="search" placeholder="Search" prepend-inner-icon="mdi-magnify" solo></v-text-field>
                </v-row>
            </v-col>
        </v-row>
        <v-row v-for="(section, index) in filteredSections" :key="index">
            <v-col cols="12">
                <h3>{{ section.title }}</h3>
                <v-divider></v-divider>
            </v-col>
            <v-col cols="12" sm="6" md="4" lg="3" v-for="(consultant, idx) in section.consultants" :key="idx">
                <v-card>
                    <v-card-title>
                        {{ consultant.name }}
                    </v-card-title>
                    <v-card-subtitle>
                        {{ consultant.description }}
                    </v-card-subtitle>
                    <v-card-actions>
                        <v-btn color="primary" text @click="viewDetails(consultant)">
                            상세보기
                        </v-btn>
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
import axios from 'axios';

export default {
    data() {
        return {
            search: '',
            accessToken: null, 
            sections: []    //axios get()으로 가져온 데이터를 sections: []에 저장하여 UI에서 데이터 표시
        };
    },
    computed: {
        filteredSections() {            //검색기능 
            if (!this.search) {
                return this.sections;
            }
            return this.sections.map(section => {
                return {
                    title: section.title,
                    consultants: section.consultants.filter(consultant => 
                        consultant.name.includes(this.search) ||        //회사명 호출
                        consultant.description.includes(this.search)    //회사 정보 호출
                    )
                };
            }).filter(section => section.consultants.length > 0);
        }
    },
    mounted() {
        this.fetchConsultants();
        this.accessToken = localStorage.getItem('token');
    },
    methods: {
        async fetchConsultants() {
         try {
            const response = await axios.get('https://localhost:8080/api/consulting', {
            headers: {
                Authorization: `Bearer ${this.accessToken}`
                }
    });
    this.sections = response.data.data;
  } catch (error) {
    console.error("Error:", error);
  }
},
        viewDetails(consultant) {
            // 상세보기 버튼 클릭 시 동작
            console.log(consultant);
        },
    },
};
</script>

<style scoped>
.v-card {
    margin-bottom: 20px;
}
</style>
