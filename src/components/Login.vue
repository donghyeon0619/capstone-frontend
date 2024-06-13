<template>
  <v-container fluid>
    <v-row>
      <v-col cols="6" class="left-section">
        <v-img :src="require('@/assets/esglogo.svg')" alt="ESG Solutions Logo" class="logo"></v-img>
      </v-col>
      <v-col cols="6" class="right-section">
        <div class="login-form">
          <h1>로그인</h1>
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
          <v-btn color="#2926B4" block @click="login" dark>로그인</v-btn>
          <p>
            계정이 없으신가요?
            <router-link to="/signup">회원가입</router-link>
          </p>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import firebase from 'firebase/app';
import 'firebase/auth';
import axios from 'axios'; // axios를 임포트합니다.

export default {
  name: 'Login',
  data() {
    return {
      email: '',
      password: '',
    };
  },
  methods: {
    async login() {
      try {
        // Firebase로부터 사용자 인증
        const userCredential = await firebase.auth().signInWithEmailAndPassword(this.email, this.password);
        const token = await userCredential.user.getIdToken(); // ID 토큰을 가져옵니다.

        // 백엔드로 ID 토큰 전송 및 검증 요청
        const response = await axios.post('https://localhost:8080/api/verifyToken', {
          idToken: token
        });

        if (response.data.success) {
          alert('로그인 완료!');
          localStorage.setItem('isLoggedIn', 'true');
          this.$router.push('/');
        } else {
          throw new Error('인증에 실패했습니다.');
        }
      } catch (err) {
        alert('로그인 실패: ' + err.message);
      }
    },
  },
};
</script>

<style scoped>
.left-section {
  background-color: #2926B4;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.right-section {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
}

.logo {
  width: 60%;
}

.login-form {
  width: 80%;
  max-width: 400px;
  text-align: center;
}

.login-form h1 {
  margin-bottom: 30px;
  color: #2926B4;
}

.login-form p {
  margin-top: 20px;
}
</style>
