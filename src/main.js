import Vue from 'vue'
import App from './App'
import router from './router'
import firebase from 'firebase'
import vuetify from './plugins/vuetify'



Vue.config.productionTip = false

var firebaseConfig = {
  apiKey: process.env.VUE_APP_FIREBASE_API_KEY,
  authDomain: process.env.VUE_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VUE_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VUE_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VUE_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VUE_APP_FIREBASE_APP_ID
}

firebase.initializeApp(firebaseConfig);



/* import axios from 'axios'
axios.defaults.baseURL = 'http://localhost.:8080'
const app = createApp(App);
app.config.globalProperties.axios = axios
app.use(router).mount('#app') */

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  vuetify,
  render: h => h(App)
})