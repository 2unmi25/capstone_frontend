import { createRouter, createWebHistory } from 'vue-router';
import MainHome from '../components/MainHome.vue';
import LoginView from '../components/LoginView.vue';
import SignUp from '../components/SignUp.vue';
import FoundItemsList from '../components/FoundItemsList.vue';
import FoundItemDetail from '../components/FoundItemDetail.vue';
import LostItemsList from '../components/LostItemsList.vue';
import LostItemDetail from '../components/LostItemDetail.vue';
import WritePage from '@/components/WritePage.vue';
import FrequentlyAsked from '../components/FrequentlyAsked.vue';
import MyPage from '../components/MyPage.vue'; 

const routes = [
  { path: '/', name: 'home', component: MainHome },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/signup', name: 'signup', component: SignUp },
  { path: '/found-items', component: FoundItemsList }, 
  { path: '/found-items/:id', component: FoundItemDetail }, 
  { path: '/lost-items', component: LostItemsList },
  { path: '/lost-items/:id', component: LostItemDetail },
  { path: '/write', component: WritePage },
  { path: '/faq', component: FrequentlyAsked },
  { path: '/mypage', component: MyPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
