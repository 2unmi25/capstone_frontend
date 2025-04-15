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
          <li @click="selectMenu('edit-info')" :class="{ active: selectedMenu === 'edit-info' }">개인정보 수정</li>
          <li @click="selectMenu('mypost')" :class="{ active: selectedMenu === 'mypost' }">내가 쓴 게시글</li>
          <li @click="selectMenu('inquiries')" :class="{ active: selectedMenu === 'inquiries' }">내가 문의한 내역</li>
          <li @click="selectMenu('withdraw')" :class="{ active: selectedMenu === 'withdraw' }">회원 탈퇴</li>
        </ul>
      </aside>

      <!-- 개인정보 수정 폼 -->
      <section class="info-edit-form" v-if="selectedMenu === 'edit-info'">
        <div class="form-container">
          <form @submit.prevent="updateInfo">
            <div class="form-group">
              <label for="email">이메일</label>
              <input id="email" type="email" v-model="userInfo.email"  placeholder="이메일을 입력하세요" />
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

            <!-- 수정하기 버튼 -->
            <button type="submit" class="update-button">수정하기</button>
          </form>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import { updateUserInfo } from '@/api/apiMethod';

export default {
  name: "MyPage",
  data() {
    return {
      selectedMenu: "edit-info",
      userInfo: {
        email: "",
        password: "",
        name: "",
        phoneNumber: "",
      },
      confirmPassword: "",
    };
  },
  methods: {
    selectMenu(menu) {
      this.selectedMenu = menu;
    },
    async updateInfo() {
      if (this.userInfo.password !== this.confirmPassword) {
        alert("비밀번호가 일치하지 않습니다.");
        return;
      }
      try {
        await updateUserInfo(this.userInfo);
        alert("정보가 성공적으로 수정되었습니다!");
        // 필요하다면 사용자 정보 갱신 등 추가 작업
      } catch (error) {
        alert(error.message || "회원정보 수정 중 문제가 발생했습니다.");
      }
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
  background-color: #a1203c;
  color: white;
  text-align: left;
  padding: 2px;
  border-radius: 5px;
  padding-left:30px;
}

/* 헤더의 글자 크기 조정 */
.mypage-header h1 {
  font-size: 24px; /* 글자 크기를 줄임 */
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
    padding:40px;
  flex-grow: 1; /* 남은 공간 차지 */
  display: flex; /* 중앙 배치 */
  justify-content: center; /* 가로 중앙 정렬 */
}

/* 폼 컨테이너 */
.form-container {
  width: calc(100% - 40px); /* 양쪽 여백 포함 너비 */
  max-width: 400px; /* 최대 너비 제한 */
  padding: 20px; /* 내부 여백 */
  border-radius: 10px; /* 모서리 둥글게 */
  background-color: #ffffff; /* 흰색 배경 */
  box-shadow: rgba(0,0,0,0.1) 0px 4px 6px; /* 그림자 추가 */
}

/* 폼 그룹 스타일 */
.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block; /* 레이블을 블록으로 설정해 정렬 */
}

.form-group input {
  width: calc(100% - 10px);
  height: 40px; /* 입력 필드 높이 증가 */
  border-radius: 8px; /* 입력 필드 모서리 둥글게 */
  border: solid #ddd; /* 테두리 색상 */
}
.update-button {
  width: calc(100% - 10px);
  height: 50px; /* 버튼 높이 증가 */
  background-color: #a1203c; /* 버튼 배경색 */
  color: white; /* 버튼 텍스트 색상 */
  border: none; /* 버튼 테두리 제거 */
  border-radius: 8px; /* 버튼 모서리 둥글게 */
  font-size: 16px; /* 텍스트 크기 */
  font-weight: bold; /* 텍스트 굵기 */
  cursor: pointer; /* 마우스 오버 시 손가락 모양 표시 */
  transition: background-color 0.3s ease; /* 배경색 변화 애니메이션 */
}

</style>