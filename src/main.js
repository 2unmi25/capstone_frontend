import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // 라우터 임포트
import store from './store/index'; // Vuex store 임포트
import { library } from '@fortawesome/fontawesome-svg-core';
import { fas } from '@fortawesome/free-solid-svg-icons'; // 전체 solid 아이콘
import { far } from '@fortawesome/free-regular-svg-icons'; // 전체 regular 아이콘
import { fab } from '@fortawesome/free-brands-svg-icons'; // 전체 brands 아이콘
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

library.add(fas, far, fab);
const app = createApp(App);
app.component('font-awesome-icon', FontAwesomeIcon); // 전역 등록
app.use(router); // 라우터 추가
app.use(store); // Vuex 등록
app.mount('#app'); // HTML의 #app 요소에 마운트
