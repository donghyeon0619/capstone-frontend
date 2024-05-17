import Vue from 'vue'
import Router from 'vue-router'

import Login from '@/components/Login'
import SignUp from '@/components/SignUp'
import Response from '@/components/Response.vue'
import Dashboard from '@/views/Dashboard.vue'
import index from '@/views/index.vue'
import Scope from '@/views/Scope'
import Solutions from '@/views/Solutions' // 추가 필요
import Consulting from '@/views/Consulting' // 추가 필요
import Report from '@/views/Report' // 추가 필요

Vue.use(Router)

function requireAuth(to, from, next) {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  if (!isLoggedIn && to.path !== '/login' && to.path !== '/signup') {
    next({
      path: '/login',
      query: { redirect: to.fullPath }
    });
  } else {
    next();
  }
}

export default new Router({
  mode: 'history',
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: Login
    },
    {
      path: '/signup',
      name: 'SignUp',
      component: SignUp
    },
    {
      path: '/response',
      name: 'Response',
      component: Response
    },
    {
      path: '/',
      name: 'Dashboard',
      component: Dashboard,
      beforeEnter: requireAuth, // 로그인 필요
      children: [
        {
          path: '',
          redirect: { name: 'Home' } // '/' 접속 시 자동으로 Home으로 리다이렉트
        },
        {
          path: 'home',
          name: 'Home',
          component: Dashboard
        },
        {
          path: 'index',
          name: 'index',
          component: index
        },
        {
          path: 'scope',
          name: 'Scope',
          component: Scope
        },
        {
          path: 'solutions',
          name: 'Solutions',
          component: Solutions
        },
        {
          path: 'consulting',
          name: 'Consulting',
          component: Consulting
        },
        {
          path: 'report',
          name: 'Report',
          component: Report
        }
      ]
    }
  ]
})
