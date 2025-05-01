import { createStore } from 'vuex';
import notifications from './modules/notifications';

export default createStore({
  state: {
    isLoggedIn: false, // 로그인 상태
    user: null         // 사용자 정보
  },
  mutations: {
    // 로그인 성공 시 상태 변경
    login(state, userData) {
      state.isLoggedIn = true;
      state.user = userData;
    },
    // 로그아웃 시 상태 초기화
    logout(state) {
      state.isLoggedIn = false;
      state.user = null;
    }
  },
  actions: {
    // 비동기 로그인 처리 (예시)
    async login({ commit }, credentials) {
      const response = await fetch('http://localhost:8081/api/v1/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
        credentials: 'include',
      });
    
      if (!response.ok) throw new Error('로그인 실패');
    
      // 서버가 로그인 시 사용자 정보를 바로 반환하지 않으면, 추가로 사용자 정보 API 호출
      const userResponse = await fetch('http://localhost:8081/api/v1/users/myPage', {
        credentials: 'include',
      });
      if (!userResponse.ok) throw new Error('사용자 정보 조회 실패');
      const userData = await userResponse.json();
      commit('login', userData);
    },
    // 새로고침시 로그인상태
    async fetchUserIfLoggedIn({ commit }) {
      try {
        const response = await fetch('http://localhost:8081/api/v1/users/myPage', {
          credentials: 'include', // 쿠키 인증
        });
        if (response.ok) {
          const userData = await response.json();
          commit('login', userData);
        }
        // else: 로그인 안 된 상태이므로 아무것도 안 함
      } catch (e) {
        // 네트워크 에러 등 무시
      }
    },
  },
  modules: {
    notifications
  },

});
