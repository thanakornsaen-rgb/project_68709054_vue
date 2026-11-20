import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/customer',
    name: 'customer',
    component: () => import(/* webpackChunkName: "about" */ '../views/Customer.vue')
  },
  {
    path: '/employee',
    name: 'employee',
    component: () => import(/* webpackChunkName: "about" */ '../views/Employee.vue')
  },
  {
    path: '/add_customer',
    name: 'add_customer',
    component: () => import(/* webpackChunkName: "about" */ '../views/Add_Customer.vue')
  },
  {
    path: '/add_employee',
    name: 'add_employee',
    component: () => import(/* webpackChunkName: "about" */ '../views/Add_Employee.vue')
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import(/* webpackChunkName: "about" */ '../views/contact.vue')
  },
  {
    path: '/add_contact',
    name: 'add_contact',
    component: () => import(/* webpackChunkName: "about" */ '../views/Add_Contact.vue')
  },
  {
    path: '/customer_crud',
    name: 'customer_crud',
    component: () => import(/* webpackChunkName: "about" */ '../views/Customer_crud.vue')
  },
  {
    path: '/employee_crud',
    name: 'employee_crud',
    component: () => import(/* webpackChunkName: "about" */ '../views/Employee_crud.vue')
  },
  {
    path: '/contact_crud',
    name: 'contact_crud',
    component: () => import(/* webpackChunkName: "about" */ '../views/Contact_crud.vue')
  },
  {
    path: '/product',
    name: 'product',
    component: () => import(/* webpackChunkName: "about" */ '../views/Product.vue')
  },
  {
    path: '/show_product',
    name: 'show_product',
    component: () => import(/* webpackChunkName: "about" */ '../views/Show_product.vue')
  },
  {
    path: '/asset',
    name: 'asset',
    component: () => import(/* webpackChunkName: "about" */ '../views/Asset.vue')
  },
  {
    path: '/login',
    name: 'login',
    
    component: () => import( '../views/Login.vue')
  }
 
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})


// ตรวจสอบสิทธิ์ก่อนเปลี่ยนหน้า
router.beforeEach((to, from, next) => {

  // ตรวจสอบสถานะ Login จาก localStorage
  const isLoggedIn = localStorage.getItem('adminLogin') === 'true'

  // ถ้าหน้านั้นต้อง Login แต่ยังไม่ได้ Login
  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/login')
  }

  // ถ้า Login แล้ว ไม่ต้องกลับไปหน้า Login
  else if (to.path === '/login' && isLoggedIn) {
    next('/')
  }

  // กรณีอื่น ๆ อนุญาตให้เข้าหน้าได้
  else {
    next()
  }
})


export default router