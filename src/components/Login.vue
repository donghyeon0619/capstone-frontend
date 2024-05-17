<template>
  <v-container fluid>
    <v-row>
      <!-- 왼쪽 섹션: 로고와 배경 색상 -->
      <v-col cols="12" md="6" style="background-color: #2926B4;">
      
        <v-img
          :src="require('@/assets/esglogo.svg')"
          alt="ESG Solutions Logo"
        ></v-img>
      
      </v-col>

      <!-- 오른쪽 섹션: 로그인 폼 -->
      <v-col cols="12" md="6">
        <h1 class="headline mb-3" center>로그인</h1>
        <v-form @submit.prevent="login">
          <v-text-field
            v-model="email"
            prepend-inner-icon="mdi-account-circle"
            label="이메일을 입력해주세요."
            outlined
            dense
          ></v-text-field>
          <v-text-field
            v-model="password"
            prepend-inner-icon="mdi-lock"
            label="비밀번호를 입력해주세요."
            type="password"
            outlined
            dense
          ></v-text-field>
          <v-btn
            color= "#2926B4"
            text-color="white"
            block
            type="submit"
          >
            로그인
          </v-btn>
        </v-form>
        <div class="mt-3">
          계정이 없으신가요? <router-link to="/signup">회원가입</router-link>
        </div>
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
          localStorage.setItem('isLoggedIn', 'true')
          this.$router.push('/')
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