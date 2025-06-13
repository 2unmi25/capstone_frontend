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
          <span v-if="hasNotifications" class="notification-badge"></span>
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
    ...mapState(['isLoggedIn', 'user']),
    ...mapGetters('notifications', ['hasNotifications'])
  },
  methods: {
    async logout() {
      try {
        await apiLogout();
        this.$store.commit('logout');
        alert('로그아웃되었습니다.');
        this.$router.push('/');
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
    this.$store.dispatch('notifications/fetchHasNotifications');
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
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.left-section {
  display: flex;
  align-items: center;
}

.logo {
  width: 60px;
  height: auto;
  cursor: pointer;
  margin-right: 15px;
}

.search-bar {
  padding: 5px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.right-section {
  display: flex;
  margin-top: 8px;
}

.login-btn,
.signup-btn {
  margin-left: 10px;
  padding: 7px 12px;
  font-size: 16px;
  border: none;
  border-radius: 4px;
  width: 100px;
  height: 40px;
}

.login-btn {
  background-color: #f0f0f0;
  cursor: pointer;
}

.signup-btn {
  background-color: #a1203c;
  cursor: pointer;
  color: white;
}

.nav-links {
  width: 80vw;
  max-width: 1200px;
  height: 30px;
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  padding: 10px 0;
  background: transparent;
}

.nav-item {
  color: #fff;
  font-weight: bold;
  text-decoration: none;
  font-size: 20px;
  cursor: pointer;
}

.nav-item:hover {
  text-decoration: underline;
}

.nav-bar-bg {
  background: #a1203c;
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
}

.notification-badge {
  background: #f10404;
  border-radius: 100%;
  width: 8px;
  height: 8px;
  display: block;
  position: absolute;
  right: -3px;
  top: 2px;
}

.notification-wrapper {
  position: relative;
  display: inline-block;
  margin-right: 15px;
}

.notification-dropdown {
  position: absolute;
  top: 120%;
  right: 0;
  z-index: 1000;
  min-width: 350px;
  max-width: 400px;
}

.notification-icon {
  color: rgba(224, 224, 21, 0.953);
  font-size: 30px;
  cursor: pointer;
}

.brand-name {
  font-size: 1.5rem;
  color: #a1203c;
  font-weight: bold;
  letter-spacing: 1px;
  vertical-align: middle;
  cursor: pointer;
  user-select: none;
}
</style>
