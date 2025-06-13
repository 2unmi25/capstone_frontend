<template>
  <div class="login-container">
    <div class="login-box">
      <h2>로그인</h2>
      <form @submit.prevent="login">
        <input 
          type="email" 
          v-model="email" 
          placeholder="이메일" 
          class="input-field"
        />
        <input 
          type="password" 
          v-model="password" 
          placeholder="비밀번호" 
          class="input-field"
        />
        <div class="checkbox-container">
          <input type="checkbox" v-model="rememberMe" id="rememberMe" />
          <label for="rememberMe">로그인 상태 유지</label>
        </div>
        <button type="submit" class="login-button">로그인</button>
      </form>
    </div>
  </div>
</template>

<script>
import { loginUser, fetchHasNotifications } from '@/api/apiMethod';

export default {
  data() {
    return {
      email: '',
      password: '',
      rememberMe: false,
      eventSource: null,
    };
  },
  methods: {
    async login() {
      if (!this.email || !this.password) {
        alert('이메일과 비밀번호를 입력해주세요.');
        return;
      }

      try {
        const data = await loginUser({
          email: this.email,
          password: this.password,
          rememberMe: this.rememberMe,
        });
        alert('로그인 성공!');

        // Vuex 상태 업데이트
        this.$store.commit('login', data);

        // 알림 여부 API 호출 및 Vuex 반영
        try {
          const hasUnread = await fetchHasNotifications();
          this.$store.commit('notifications/SET_HAS_UNREAD', hasUnread);
        } catch (err) {
          console.error('알림 여부 확인 실패:', err);
        }

        this.subscribeToNotifications();

        // 메인 홈페이지로 이동
        this.$router.push('/');
      } catch (error) {
        alert(error.message || '로그인 중 문제가 발생했습니다.');
      }
    },
    subscribeToNotifications() {
      if (this.eventSource) {
        this.eventSource.close();
      }

      this.eventSource = new EventSource('http://localhost:8081/api/notify/subscribe', {
        withCredentials: true
      });

      this.eventSource.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.type === 'notification') {
          this.$store.commit('notifications/ADD_NOTIFICATION', msg.data);
        }
        // 이제 hasUnread는 SSE에서 처리하지 않음
      };

      this.eventSource.onerror = (error) => {
        console.error('SSE 연결 오류:', error);
        this.eventSource.close();
      };
    }
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 690px;
  background-color: #f5f5f5;
}

.login-box {
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
  width: 350px;
}

.login-box h2 {
  margin-bottom: 20px;
}

.input-field {
  width: calc(100% - 20px);
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.checkbox-container {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.checkbox-container label{
    font-size:14px
}

.login-button {
  width: calc(100% - 20px);
  padding: 10px;
  background-color: #b22222;
  color: white;
  border: none;
  border-radius: 4px;
}
</style>
