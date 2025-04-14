<template>
  <div class="mypage-container">
    <!-- 헤더 -->
    <header class="mypage-header">
      <h1>마이페이지</h1>
    </header>

    <div class="mypage-content">
      <!-- 사이드바 -->
      <aside class="sidebar">
        <ul>
          <li @click="selectMenu('reservation')" :class="{ active: selectedMenu === 'reservation' }">예매 내역</li>
          <li @click="selectMenu('edit-info')" :class="{ active: selectedMenu === 'edit-info' }">개인정보 수정</li>
          <li @click="selectMenu('inquiries')" :class="{ active: selectedMenu === 'inquiries' }">내가 문의한 내역</li>
          <li @click="selectMenu('withdraw')" :class="{ active: selectedMenu === 'withdraw' }">회원 탈퇴</li>
        </ul>
      </aside>

      <!-- 개인정보 수정 폼 -->
      <section class="info-edit-form" v-if="selectedMenu === 'edit-info'">
        <form @submit.prevent="updateInfo">
          <div class="form-group">
            <label for="email">이메일</label>
            <input id="email" type="email" v-model="userInfo.email" readonly />
          </div>

          <div class="form-group">
            <label for="password">비밀번호</label>
            <input id="password" type="password" v-model="userInfo.password" placeholder="비밀번호를 입력하세요" />
          </div>

          <div class="form-group">
            <label for="confirmPassword">비밀번호 확인</label>
            <input id="confirmPassword" type="password" v-model="confirmPassword" placeholder="비밀번호를 다시 입력하세요" />
          </div>

          <div class="form-group">
            <label for="name">이름</label>
            <input id="name" type="text" v-model="userInfo.name" placeholder="이름을 입력하세요" />
          </div>

          <div class="form-group">
            <label for="phone">전화번호</label>
            <input id="phone" type="tel" v-model="userInfo.phoneNumber" placeholder="'-' 없이 입력하세요" />
          </div>

          <button type="submit" class="update-button">수정하기</button>
        </form>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  name: "MyPage",
  data() {
    return {
      selectedMenu: "edit-info", // 기본 메뉴 선택
      userInfo: {
        email: "2unmi24@naver.com",
        password: "",
        name: "심은미",
        phoneNumber: "01012345678",
      },
      confirmPassword: "",
    };
  },
  methods: {
    selectMenu(menu) {
      this.selectedMenu = menu;
    },
    updateInfo() {
      if (this.userInfo.password !== this.confirmPassword) {
        alert("비밀번호가 일치하지 않습니다.");
        return;
      }
      alert("정보가 성공적으로 수정되었습니다!");
    },
  },
};
</script>

<style scoped>
/* 전체 컨테이너 */
.mypage-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

/* 헤더 */
.mypage-header {
  width: 100%;
  background-color: #b22222;
  color: white;
  text-align: center;
  padding: 10px;
}

/* 콘텐츠 영역 */
.mypage-content {
  display: flex;
  width: 100%;
  max-width: 1200px;
}

/* 사이드바 */
.sidebar {
  width: 200px;
}

.sidebar ul {
  list-style-type: none;
  padding-left: 0;
}

.sidebar li {
  padding: 10px;
  cursor: pointer;
}

.sidebar li.active {
  background-color: #f8f9fa;
}

/* 개인정보 수정 폼 */
.info-edit-form {
  flex-grow: 1;
}

form {
  max-width: 500px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
}

.form-group input {
  width: calc(100% -10);
}

.update-button{
background-color:red;color:white
}
</style>
