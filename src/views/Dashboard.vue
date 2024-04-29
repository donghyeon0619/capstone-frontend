<template>
    <v-app>
      <v-navigation-drawer app permanent>
        <v-list dense>
          <v-list-item link>
            <v-list-item-icon>
              <v-icon>mdi-home</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>Dashboard</v-list-item-title>
            </v-list-item-content>
          </v-list-item>

          <v-list-item link>
            <v-list-item-icon>
              <v-icon>mdi-account</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>Scope 1,2</v-list-item-title>
            </v-list-item-content>
          </v-list-item>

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
  