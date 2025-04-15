import { createRouter, createWebHistory } from 'vue-router';
import MainHome from '../views/MainHome.vue';
import LoginView from '../views/user/LoginView.vue';
import SignUp from '../views/user/SignUp.vue';
import FoundItemsList from '../views/founditem/FoundItemsList.vue';
import FoundItemDetail from '../views/founditem/FoundItemDetail';
import LostItemsList from '../views/lostitem/LostItemsList.vue';
import LostItemDetail from '../views/lostitem/LostItemDetail.vue';
import WritePage from '@/views/lostitem/WritePage.vue';
import FrequentlyAsked from '../views/FAQ/FrequentlyAsked.vue';
import MyPage from '../views/user/MyPage.vue'; 

const requireAuth = async (to, from, next) => {
  try {
    // 인증 확인용 API 호출 (예: /api/v1/users/me)
    const response = await fetch('http://localhost:8081/api/v1/users/me', {
      credentials: 'include'
    });
    if (response.ok) {
      next();
    } else {
      throw new Error();
    }
  } catch {
    alert('로그인이 필요합니다.');
    next('/login');
  }
};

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
  { path: '/mypage', component: MyPage, beforeEnter: requireAuth, },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
