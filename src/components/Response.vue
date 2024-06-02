<template>
  <div>
    <input type="email" v-model="email" placeholder="Enter your email">
    <input type="password" v-model="password" placeholder="Enter your password">
    <button @click="login">Login and Fetch Token</button>
    <p v-if="userToken">Token: {{ userToken }}</p> <!-- 토큰 출력 -->
    <p v-if="loginError">{{ loginError }}</p>

    <button @click="fetchData">Fetch Data from Spring Boot</button>
    <ul>
      <li v-for="(item, index) in items" :key="index">{{ item }}</li>
    </ul>
    <button @click="get">Fetch Data from JSONPlaceholder</button>
    <p>{{ data }}</p>
  </div>
</template>

<script>
import axios from 'axios'
import firebase from 'firebase/app'
import 'firebase/auth'

export default {
  data() {
    return {
      email: '',
      password: '',
      items: [],
      data: [],
      id: 1,
      userToken: null,
      loginError: ''
    };
  },
  methods: {
    login() {
      firebase.auth().signInWithEmailAndPassword(this.email, this.password)
          .then(({ user }) => {
            user.getIdToken().then(token => {
              this.userToken = token;
              console.log('Firebase ID Token:', token);
            }).catch(error => {
              this.loginError = 'Error fetching token: ' + error.message;
            });
          })
          .catch(error => {
            this.loginError = 'Login Failed: ' + error.message;
            console.error('Login failed:', error);
          });
    },
    fetchData() {
      if (this.userToken) {
        axios.get('http://localhost:8080/api/items', {
          headers: {
            'Authorization': `Bearer ${this.userToken}`
          }
        })
            .then(response => {
              this.items = response.data;
            })
            .catch(error => {
              console.error('Error fetching data:', error);
            });
      } else {
        console.error('No token available.');
      }
    },
    get() {
      axios.get(`https://jsonplaceholder.typicode.com/todos/${this.id}`)
          .then(result => {
            this.data.push(result.data);
            this.id++;
          })
          .catch(error => {
            console.error('Error fetching data:', error);
          });
    }
  }
};
</script>

<style>
/* CSS here */
</style>