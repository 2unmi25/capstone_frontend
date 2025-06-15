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
import KioskHome from '@/views/Kiosk/KioskHome.vue';
import KioskFind from '@/views/Kiosk/KioskFind.vue';
import KioskPut from '@/views/Kiosk/KioskPut.vue';
import InfoPut from '@/views/Kiosk/InfoPut.vue';
import LocationPut from '@/views/Kiosk/LocationPut.vue';
import KioskSuccess from '@/views/Kiosk/KioskSuccess.vue';
import QrSuccess from '@/views/Kiosk/QrSuccess.vue';
import QrFail from '@/views/Kiosk/QrFail.vue';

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
  {path: '/kiosk', component: KioskHome},
  {path: '/kiosk/find', component: KioskFind},
  {path: '/kiosk/put', component: KioskPut},
  {path: '/kiosk/InfoPut', name: 'InfoPut', component: InfoPut },
  {path: '/kiosk/LocationPut', name: 'LocationPut', component: LocationPut },
  {path: '/kiosk/success', name: 'KioskSuccess', component: KioskSuccess },
  { path: '/kiosk/qr/success', name: 'QrSuccess', component: QrSuccess },
  { path: '/kiosk/qr/fail', name: 'QrFail', component: QrFail },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
