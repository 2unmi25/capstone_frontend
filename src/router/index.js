import { createRouter, createWebHistory } from 'vue-router';
import MainHome from '../components/frame/MainHome.vue';
import LoginView from '../components/user/LoginView.vue';
import SignUp from '../components/user/SignUp.vue';
import FoundItemsList from '../components/founditem/FoundItemsList.vue';
import FoundItemDetail from '../components/founditem/FoundItemDetail';
import LostItemsList from '../components/lostitem/LostItemsList.vue';
import LostItemDetail from '../components/lostitem/LostItemDetail.vue';
import WritePage from '@/components/lostitem/WritePage.vue';
import FrequentlyAsked from '../components/FAQ/FrequentlyAsked.vue';
import MyPage from '../components/user/MyPage.vue'; 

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
