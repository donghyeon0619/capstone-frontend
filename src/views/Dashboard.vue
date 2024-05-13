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
            <v-icon>mdi-home</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>Dashboard</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-item link :to="{ name: 'Scope' }" @click="updateTitle('Scope')">
          <v-list-item-icon>
            <v-icon>mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>Scope</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-item link :to="{ name: 'Solutions' }" @click="updateTitle('ESG Solutions')">
          <v-list-item-icon>
            <v-icon>mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>ESG Solutions</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-item link :to="{ name: 'Consulting' }" @click="updateTitle('ESG 컨설팅 및 인증')">
          <v-list-item-icon>
            <v-icon>mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>ESG 컨설팅 및 인증</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-item link :to="{ name: 'Report' }" @click="updateTitle('AI 지속가능경영보고서')">
          <v-list-item-icon>
            <v-icon>mdi-account</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>AI 지속가능경영보고서</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app>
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
      <button @click="logout">Logout</button>
    </v-app-bar>

    <v-main>
      <router-view/>
    </v-main>
  </v-app>
</template>

<script>
export default {
  data() {
    return {
      selectedItemTitle: 'Dashboard',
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
