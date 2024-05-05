<template>
  <v-container style="height: 100vh;" fluid>
    <v-row align="center" justify="center" class="fill-height">

      <!-- 왼쪽 섹션: 로고와 배경 색상 -->
      <v-col cols="12" md="6" class="d-flex justify-center align-center" style="background-color: #000080;">
        <v-img
          :src="require('@/assets/esglogo.png')"
          alt="ESG Solutions Logo"
          contain
          max-height="100%"
          max-width="100%"
        ></v-img>
      </v-col>

      <!-- 오른쪽 섹션: 로그인 폼 -->
      <v-col cols="12" md="6" class="d-flex justify-center align-center">
        <v-card class="elevation-12" style="max-width: 400px;">
          <v-card-title class="text-h5 text-center">로그인</v-card-title>
          <v-card-text>
            <v-form @submit.prevent="login">
              <v-text-field
                v-model="email"
                label="이메일을 입력해주세요."
                outlined
                dense
              ></v-text-field>
              <v-text-field
                v-model="password"
                label="비밀번호를 입력해주세요."
                type="password"
                outlined
                dense
              ></v-text-field>
              <v-btn
                large
                color="blue darken-2"
                class="white--text"
                block
                type="submit"
              >
                로그인
              </v-btn>
            </v-form>
          </v-card-text>
          <v-card-actions class="justify-center">
            계정이 없으신가요? <router-link to="/signup" class="blue--text">회원가입</router-link>
          </v-card-actions>
        </v-card>
      </v-col>

    </v-row>
  </v-container>
</template>



<script>
import firebase from 'firebase';

export default {
  name: 'Login',
  data() {
    return {
      email: '',
      password: '',
    };
  },
  methods: {
    login() {
      firebase
        .auth()
        .signInWithEmailAndPassword(this.email, this.password)
        .then(() => {
          alert('로그인 완료!');
<<<<<<< Updated upstream
=======
          localStorage.setItem('isLoggedIn', 'true')
          this.$router.push('/')
>>>>>>> Stashed changes
        })
        .catch((err) => {
          alert('에러 : ' + err.message);
        });
    },
  },
};
</script>

<style>

</style>
