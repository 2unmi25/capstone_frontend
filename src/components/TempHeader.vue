<template>
  <header class="Tempheader">
    <div class="header-content">
      <div class="left-section">
        <img src="@/assets/logo.png" alt="Logo" class="logo" @click="$router.push('/')" />
        <input type="text" placeholder="검색어를 입력하세요" class="search-bar" />
      </div>
      <div class="right-section">
        <!-- 로그인 상태에 따라 버튼 변경 -->
        <button v-if="isLoggedIn" @click="logout" class="login-btn">로그아웃</button>
        <button v-else @click="$router.push('/login')" class="login-btn">로그인</button>
        <button v-if="isLoggedIn" @click="$router.push('/mypage')" class="signup-btn">마이페이지</button>
        <button v-else @click="$router.push('/signup')" class="signup-btn">회원가입</button>
      </div>
    </div>
    <hr class="divider" />
    <nav class="nav-links">
      <a @click="$router.push('/lost-items')" class="nav-item">분실물</a>
      <a @click="$router.push('/found-items')" class="nav-item">습득물</a>
      <a href="#" class="nav-item">FAQ</a>
      <a href="#" class="nav-item">1:1 문의</a>
    </nav>
    <hr class="divider" />
  </header>
</template>


<script>
import axios from 'axios';

export default {
  name: 'TempHeader',
  data() {
    return {
      isLoggedIn: false, // 로그인 여부를 저장
    };
  },
  async mounted() {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        this.isLoggedIn = false;
        return;
      }

      // 서버로 토큰 검증 요청
      const response = await axios.post('https://your-server.com/api/verify-token', { token });
      this.isLoggedIn = response.data.valid; // 서버 응답에 따라 로그인 여부 설정
    } catch (error) {
      console.error('토큰 검증 실패:', error);
      this.isLoggedIn = false;
    }
  },
  methods: {
    async logout() {
      try {
        const token = localStorage.getItem('authToken');
        
        // 서버에 로그아웃 요청 (선택 사항)
        await axios.post('https://your-server.com/api/logout', { token });

        localStorage.removeItem('authToken'); // 토큰 삭제
        this.isLoggedIn = false; // 로그인 상태 초기화
        alert('로그아웃되었습니다.');
        this.$router.push('/'); // 홈으로 이동
      } catch (error) {
        console.error('로그아웃 실패:', error);
      }
    },
  },
};
</script>

<style scoped>
.Tempheader {
  background-color: #f8f9fa;
  padding: 10px 20px;
}

.header-content {
  display: flex;
  justify-content: space-between; /* 왼쪽과 오른쪽 정렬 */
  align-items: center;
}

/* 왼쪽 섹션 (로고와 검색창) */
.left-section {
  display: flex;
  align-items: center;
}

.logo {
  width: 50px; /* 로고 크기 */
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
}

.login-btn,
.signup-btn {
  margin-left: 10px; /* 버튼 간격 */
  padding: 5px 10px;
  font-size: 14px;
  border: none;
  border-radius: 4px;
}

.login-btn {
  background-color: #f0f0f0; /* 로그인 버튼 색상 */
  cursor: pointer;
}

.signup-btn {
  background-color: #b22222; /* 회원가입 버튼 색상 */
  cursor: pointer;
  color: white;
}

/* 내비게이션 스타일 */
.nav-links {
  display: flex; /* 가로로 정렬 */
  justify-content: space-around; /* 항목 간 간격 균등 */
}

.nav-item {
  color: black; /* 검은색 텍스트 */
  font-weight: bold; /* 볼드체 */
  text-decoration: none; /* 밑줄 제거 */
  cursor: pointer;
}

.nav-item:hover {.nav-links {
  display: flex; /* 가로로 정렬 */
  justify-content: space-around; /* 항목 간 간격 균등 */
}
  text-decoration: underline;
}

/* 구분선 스타일 */
.divider {
  border: none;
  border-top: 1px solid #ddd; /* 얇은 구분선 */
}
</style>
