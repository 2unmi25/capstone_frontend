<template>
  <header class="Tempheader">
    <div class="header-content">
      <div class="left-section">
        <img src="/finder.png" alt="Logo" class="logo" @click="$router.push('/')" />
        <span class="brand-name" @click="$router.push('/')">찾아주세종</span>
      </div>
      <div class="right-section">
      <div class="notification-wrapper" ref="notiWrap" @click.stop="toggleNotifications">
        <span class="notification-icon"><font-awesome-icon :icon="['fas', 'bell']" /></span>
        <span v-if="unreadCount" class="notification-badge"></span>
        <!-- 알림 드롭다운/팝오버 -->
        <NotificationCenter
          v-if="showNotifications"
          :notifications="filteredNotifications"
          @read="markRead"
          @close="showNotifications = false"
          class="notification-dropdown"
          :style="dropdownStyle"
        />
      </div>
       
        <!-- 로그인 상태에 따라 버튼 변경 -->
        <button v-if="isLoggedIn" @click="logout" class="login-btn">로그아웃</button>
        <button v-else @click="$router.push('/login')" class="login-btn">로그인</button>
        <button v-if="isLoggedIn" @click="$router.push('/mypage')" class="signup-btn">마이페이지</button>
        <button v-else @click="$router.push('/signup')" class="signup-btn">회원가입</button>
      </div>
    </div>
    <div class="nav-bar-bg">
    
    <nav class="nav-links">
      <a @click="$router.push('/lost-items')" class="nav-item">분실물</a>
      <a @click="$router.push('/found-items')" class="nav-item">습득물</a>
      <a @click="$router.push('/faq')" class="nav-item">FAQ</a>
      <a @click="$router.push('/qna')" class="nav-item">1:1 문의</a>
    </nav>
    
    </div>
  </header>
</template>

<script>
import { mapState, mapGetters } from 'vuex';
import NotificationCenter from '@/views/user/NotificationCenter.vue';
import { logout as apiLogout } from '@/api/apiMethod';

export default {
  name: 'TempHeader',
  components: { NotificationCenter },
  data() {
    return {
      showNotifications: false,
    };
  },
  computed: {
    ...mapState(['isLoggedIn', 'user']), // Vuex 상태 가져오기
     ...mapGetters('notifications', ['unreadCount'])
  },
   methods: {
    async logout() {
  try {
    await apiLogout(); // 쿠키 기반 로그아웃
    this.$store.commit('logout'); // Vuex 상태 초기화 (mutation 이름에 맞게 수정)
    alert('로그아웃되었습니다.');
    this.$router.push('/'); // 홈으로 이동
  } catch (error) {
    console.error('로그아웃 실패:', error);
  }
},
toggleNotifications() {
      this.showNotifications = !this.showNotifications;
    },
    handleClickOutside(e) {
      if (!this.$el.contains(e.target)) {
        this.showNotifications = false;
      }
    }
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
    this.$store.dispatch('notifications/fetchNotifications');
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
  },
};
</script>

<style scoped>

.Tempheader {
  background-color: #ffffff;
  padding-top: 10px;
  padding-bottom: 5px;
}

.header-content {
  display: flex;
  justify-content: space-between; /* 왼쪽과 오른쪽 정렬 */
  align-items: center;
  margin-bottom: 15px;
}

/* 왼쪽 섹션 (로고와 검색창) */
.left-section {
  display: flex;
  align-items: center;
}

.logo {
  width: 60px; /* 로고 크기 */
  height: auto;
  cursor: pointer;
  margin-right: 15px; /* 로고와 검색창 간격 */
}

.search-bar {
  padding: 5px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

/* 오른쪽 섹션 (로그인 및 회원가입 버튼) */
.right-section {
  display: flex;
  margin-top: 8px; /* 로그인 회원가입 버튼 내리기 */
}


.login-btn,
.signup-btn {
  margin-left: 10px; /* 버튼 간격 */

  padding: 7px 12px;
  font-size: 16px;
  border: none;
  border-radius: 4px;
  width:100px;
  height: 40px;
}

.login-btn {
  background-color: #f0f0f0; /* 로그인 버튼 색상 */
  cursor: pointer;
}

.signup-btn {
  background-color: #a1203c; /* 회원가입 버튼 색상 */
  cursor: pointer;
  color: white;
}

/* 내비게이션 스타일 */
.nav-links {
  width: 80vw;          /* 전체의 80% 너비 */
  max-width: 1200px;    /* 최대 너비 제한 (선택) */
  height: 30px;
  margin: 0 auto;       /* 중앙 정렬 */
  display: flex;
  justify-content: space-around;
  padding: 10px 0;
  background: transparent;
}

.nav-item {
  color: #fff; /* 하얀 텍스트 */
  font-weight: bold; /* 볼드체 */
  text-decoration: none; /* 밑줄 제거 */
  font-size: 20px; /* 네비바 이름 글씨 크기 */
  cursor: pointer;
}

.nav-item:hover {.nav-links {
  display: flex; /* 가로로 정렬 */
  justify-content: space-around; /* 항목 간 간격 균등 */
}
  text-decoration: underline;
}

.nav-bar-bg {
  background: #a1203c;
  width: 100vw; /* 전체 화면 너비 */
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
}


/* 알림창 */
.notification-badge {
  background: #f10404;
  border-radius: 100%;
  padding: 0.8px 3px;
  font-size: 8px;
  position: absolute;
  right: 1px;
  bottom: 23px;
  min-width: 2px;
  text-align: center;
  font-weight: bold;
  height: 8px;
}
.notification-wrapper {
  position: relative;
  display: inline-block;
}
.notification-dropdown {
  position: absolute;
  top: 120%;
  right: 0;
  z-index: 1000;
  min-width: 350px;
  max-width: 400px;
}
.notification-icon{
  color: rgba(224, 224, 21, 0.953);
  font-size:30px;
  cursor: pointer;
}
.brand-name {
  font-size: 1.5rem;
  color: #a1203c; /* 포인트 컬러 */
  font-weight: bold;
  
  letter-spacing: 1px;
  vertical-align: middle;
  cursor: pointer;
  user-select: none;
}

</style>
