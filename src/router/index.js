import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path:'/applicant',
      name:'applicant',
      component: ()=>import ('../views/ApplicantView.vue')
    },
    {
      path:'/admin',
      name:'admin',
      component: ()=>import ('../views/AdminView.vue')
    },
    {
      path:'/admin/postJob',
      name:'postJob',
      component: ()=> import ('../views/PostJobView.vue')
    },
    {
      path:'/register',
      name:'register',
      component: ()=>import ('../views/RegisterView.vue')
    },
    {
      path:'/login',
      name:'login',
      component: ()=>import ('../views/LoginView.vue')
    },
    

  ],
})

export default router
