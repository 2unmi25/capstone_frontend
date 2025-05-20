import { createRouter, createWebHistory } from 'vue-router';
import MainHome from '../views/MainHome.vue';
import LoginView from '../views/user/LoginView.vue';
import SignUp from '../views/user/SignUp.vue';
import FoundItemsList from '../views/founditem/FoundItemsList.vue';
import FoundItemDetail from '../views/founditem/FoundItemDetail.vue';
import LostItemsList from '../views/lostitem/LostItemsList.vue';
import LostItemDetail from '../views/lostitem/LostItemDetail.vue';
import WritePage from '@/views/lostitem/WritePage.vue';
import FrequentlyAsked from '../views/FAQ/FrequentlyAsked.vue';
import MyPage from '../views/user/MyPage.vue'; 
import OneToOneInquiry from '../views/FAQ/OneToOneInquiry.vue';
import QnaDetail from '../views/FAQ/InquiryDetail.vue'
import EditLostPost from '../views/lostitem/EditLostPost.vue';
import MyLostItemDetails from '../views/lostitem/MyLostItemDetail.vue';
import AdminPage from '../views/admin/AdminPage.vue';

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
  { path: '/qna', component: OneToOneInquiry },
  { path: '/qna/:id', component: QnaDetail },
  { path: '/lost-items/:id/edit', component: EditLostPost },
  { path: '/mylost-items/:id', component: MyLostItemDetails },
  {path: '/admin', component: AdminPage},
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
