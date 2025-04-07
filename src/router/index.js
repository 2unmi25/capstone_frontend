import { createRouter, createWebHistory } from 'vue-router';
import MainHome from '../components/MainHome.vue';
import LoginView from '../components/LoginView.vue';
import SignUp from '../components/SignUp.vue';
import FoundItemsList from '../components/FoundItemsList.vue';
import FoundItemDetail from '../components/FoundItemDetail.vue';

const routes = [
  { path: '/', name: 'home', component: MainHome },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/signup', name: 'signup', component: SignUp },
  { path: '/found-items', component: FoundItemsList }, // 습득물 리스트 페이지
  { path: '/found-items/:id', component: FoundItemDetail }, // 상세 페이지

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
