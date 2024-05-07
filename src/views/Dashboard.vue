<template>
  <v-app>
    <v-navigation-drawer app permanent>
      <v-list dense>
        <v-list-item>
          <v-list-item-content class="justify-center">
            <img src="@/assets/naviesglogo.svg" alt="Your Logo" height="40px">
          </v-list-item-content>
        </v-list-item>

        <v-list-item link @click="updateTitle('Dashboard')">
          <v-list-item-icon>
            <v-icon class="black--text">mdi-home</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class="black--text">Dashboard</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-item link :to="{ name: 'Scope' }" @click="updateTitle('Scope')">
          <v-list-item-icon>
            <v-icon class="black--text">mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class="black--text">Scope</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-item link :to="{ name: 'Solutions' }" @click="updateTitle('ESG Solutions')">
          <v-list-item-icon>
            <v-icon class="black--text">mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class="black--text">ESG Solutions</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        
        <v-list-item link :to="{ name: 'Consulting' }" @click="updateTitle('ESG 컨설팅 및 인증')">
          <v-list-item-icon>
            <v-icon class="black--text">mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class="black--text">ESG 컨설팅 및 인증</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-item link :to="{ name: 'Report' }" @click="updateTitle('AI 지속가능경영보고서')">
          <v-list-item-icon>
            <v-icon class="black--text">mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class="black--text">AI 지속가능경영보고서</v-list-item-title>
          </v-list-item-content>
        </v-list-item>  
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app color="white" >
      <v-toolbar-title style="color: #343C6A;">
        {{ selectedItemTitle }}
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <v-text-field
      class="hidden-sm-and-down"
      density="compact"
        label="Search"
        placeholder="Search" 
        filled 
        rounded 
        dense 
        single-line 
        prepend-inner-icon="mdi-magnify"
        variant="solo-filled"
        flat
        hide-details
      ></v-text-field>
      <v-spacer></v-spacer>
      <v-btn icon>
        <v-icon>mdi-cog</v-icon>
      </v-btn>
      <v-btn icon>
        <v-icon>mdi-bell</v-icon>
      </v-btn>
      <button class="black--text" @click="logout">Logout</button>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <!-- 메인 대시보드 콘텐츠 -->
        <router-view/>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
export default {
  data() {
    return {
      selectedItemTitle: 'Dashboard', // 초기값 설정
    }
  },
  methods: {
    updateTitle(title) {
      this.selectedItemTitle = title;
    },
    logout() {
      localStorage.removeItem('isLoggedIn');
      alert('로그아웃 되었습니다.');
      this.$router.push('/login');
    }
  }
}
</script>
