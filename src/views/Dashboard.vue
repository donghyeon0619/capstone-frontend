<template>
  <v-app>
    <v-navigation-drawer app permanent>
      <v-list dense>
        <v-list-item-title></v-list-item-title>
        <v-list-item link>
          <v-list-item-icon>
            <v-icon>mdi-home</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>Dashboard</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-item link :to="{ name: 'Scope' }">
          <v-list-item-icon>
            <v-icon>mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>Scope</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

<<<<<<< Updated upstream
          <v-list-item link>
            <v-list-item-icon>
              <v-icon>mdi-account</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>ESG Solutions</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
          <!-- 추가 메뉴 아이템 -->
          

        </v-list>
      </v-navigation-drawer>
  
      <v-app-bar app color="indigo" dark>
        <v-toolbar-title>Dashboard</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-text-field
        v-model="search"
        density="compact"
        label="Search"
        prepend-inner-icon="mdi-magnify"
        variant="solo-filled"
        flat
        hide-details
        single-line
      ></v-text-field>
        <v-btn icon>
          <v-icon>mdi-magnify</v-icon>
        </v-btn>
        <v-avatar color="info">
        <v-icon icon="mdi-account-circle"></v-icon>
        </v-avatar>
      </v-app-bar>
  
      <v-main>
        <v-container fluid>
          <!-- 메인 대시보드 콘텐츠 -->
          <h1>Welcome to Your Dashboard</h1>
        </v-container>
      </v-main>
    </v-app>
  </template>
  
=======
        <v-list-item link :to="{ name: 'Solutions' }">
          <v-list-item-icon>
            <v-icon>mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>ESG Solutions</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        
        <!-- 추가 메뉴 아이템 -->
        <v-list-item link :to="{ name: 'Consulting' }">
          <v-list-item-icon>
            <v-icon>mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>ESG 컨설팅 및 인증</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-item link :to="{ name: 'Report' }">
          <v-list-item-icon>
            <v-icon>mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>AI 지속가능경영보고서</v-list-item-title>
          </v-list-item-content>
        </v-list-item>  
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app color="indigo" dark>
      <v-toolbar-title>Dashboard</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-text-field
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
      <v-btn icon>
        <v-icon>mdi-cog</v-icon>
      </v-btn>
      <v-btn icon>
        <v-icon>mdi-bell</v-icon>
      </v-btn>
      <button @click="logout">Logout</button>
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
methods: {
  logout() {
    localStorage.removeItem('isLoggedIn');
    alert('로그아웃 되었습니다.');
    this.$router.push('/login');
  }
}
}
</script>
>>>>>>> Stashed changes
