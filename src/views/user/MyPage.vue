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
          <li
            @click="selectMenu('edit-info')"
            :class="{ active: selectedMenu === 'edit-info' }"
          >
            개인정보 수정
          </li>
          <li
            @click="selectMenu('mypost')"
            :class="{ active: selectedMenu === 'mypost' }"
          >
            내가 쓴 글
          </li>
          <li
            @click="selectMenu('mycomment')"
            :class="{ active: selectedMenu === 'mycomment' }"
          >
            내가 쓴 댓글
          </li>
          <li
            @click="selectMenu('myLostItem')"
            :class="{ active: selectedMenu === 'myLostItem' }"
          >
            내 분실물
          </li>
          <li
            @click="selectMenu('inquiries')"
            :class="{ active: selectedMenu === 'inquiries' }"
          >
            내가 문의한 내역
          </li>
          <li
            @click="selectMenu('withdraw')"
            :class="{ active: selectedMenu === 'withdraw' }"
          >
            회원 탈퇴
          </li>
        </ul>
      </aside>

      <!-- 개인정보 수정 폼 -->
      <section class="info-edit-form" v-if="selectedMenu === 'edit-info'">
        <div class="form-container">
          <form @submit.prevent="updateInfo">
            <div class="form-group">
              <label for="name">이름</label>
              <input
                id="name"
                type="text"
                v-model="userInfo.name"
                placeholder="이름을 입력하세요"
              />
            </div>

            <div class="form-group">
              <label for="phone">전화번호</label>
              <input
                id="phone"
                type="tel"
                v-model="userInfo.phone"
                placeholder="'-' 없이 입력하세요"
              />
            </div>

            <!-- 수정하기 버튼 -->
            <button type="submit" class="update-button">수정하기</button>
          </form>
        </div>
      </section>

      <!-- 회원 탈퇴 폼 -->
      <section class="withdraw-form" v-if="selectedMenu === 'withdraw'">
        <div class="form-container">
          <h2>찾아주세종</h2>
          <button class="withdraw-button" @click="showWithdrawModal = true">
            탈퇴하기
          </button>
        </div>
        <!-- 모달 -->
        <div v-if="showWithdrawModal" class="modal-backdrop">
          <div class="modal-container">
            <p>정말로 탈퇴하시겠습니까?</p>
            <div class="modal-buttons">
              <button @click="withdraw">확인</button>
              <button @click="showWithdrawModal = false">취소</button>
            </div>
          </div>
        </div>
      </section>

      <!-- 내가 쓴 글 -->
      <section v-if="selectedMenu === 'mypost'" class="mypost-list">
        <div class="form-container">
          <h2>내가 쓴 글</h2>
          <ul>
            <li v-for="post in myPosts" :key="post.id" @click="$router.push(`/lost-items/${post.id}`)"
    style="cursor:pointer">
              {{ post.title }}
            </li>
          </ul>
          <p v-if="myPosts.length === 0">작성한 글이 없습니다.</p>
        </div>
      </section>

      <!-- 내가 쓴 댓글 -->
      <section v-if="selectedMenu === 'mycomment'" class="mycomment-list">
        <div class="form-container">
          <h2>내가 쓴 댓글</h2>
          <ul>
            <li v-for="comment in myComments" :key="comment.id">
              {{ comment.content }} ({{ comment.createdAt }})
            </li>
          </ul>
          <p v-if="myComments.length === 0">작성한 댓글이 없습니다.</p>
        </div>
      </section>

      <!-- 내 분실물 -->
      <section v-if="selectedMenu === 'myLostItem'" class="mylostitem-list">
        <div class="form-container">
          <h2>내 분실물</h2>
          <ul>
            <li v-for="item in myLostItems" :key="item.id" @click="$router.push(`/mylost-items/${item.id}`)"
  style="cursor:pointer">
              {{ item.name }} ({{ item.time }})
            </li>
          </ul>
          <p v-if="myLostItems.length === 0">등록한 분실물이 없습니다.</p>
        </div>
       
      </section>

      <!-- 내가 문의한 내역 -->
      <section v-if="selectedMenu === 'inquiries'" class="myinquiries-list">
        <div class="form-container">
          <h2>내가 문의한 내역</h2>
          <!-- MyPage.vue -->
<div 
  v-for="inquiry in myInquiries" 
  :key="inquiry.id"
  class="inquiry-item"
  @click="$router.push(`/qna/${inquiry.id}`)"
  style="cursor:pointer"
>
  <span>{{ inquiry.title }}</span>
  <span :class="{'status-answered': inquiry.answered, 'status-pending': !inquiry.answered}">
    {{ inquiry.answered ? '답변완료' : '처리중' }}
  </span>
</div>

          <p v-if="myInquiries.length === 0">문의한 내역이 없습니다.</p>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import {
  updateUserInfo,
  deleteUser,
  fetchMyPosts,
  fetchMyComments,
  fetchMyLostItems,
  fetchMyInquiries,
} from "@/api/apiMethod";

export default {
  data() {
    return {
      selectedMenu: "edit-info",
      userInfo: {
        name: "",
        phone: "",
      },
      showWithdrawModal: false,
      myPosts: [],
      myComments: [],
      myLostItems: [],
      myInquiries: [],
    };
  },
  methods: {
    selectMenu(menu) {
      this.selectedMenu = menu;
      if (menu === "mypost") this.loadMyPosts();
      if (menu === "mycomment") this.loadMyComments();
      if (menu === "myLostItem") this.loadMyLostItems();
      if (menu === "inquiries") this.loadMyInquiries();
    },
    async loadMyPosts() {
      try {
        const data = await fetchMyPosts();
        this.myPosts = data.content || data; // Page 객체면 content, 아니면 배열
      } catch (e) {
        alert(e.message);
      }
    },
    async loadMyComments() {
      try {
        const data = await fetchMyComments();
        this.myComments = data.content || data;
      } catch (e) {
        alert(e.message);
      }
    },
    async loadMyLostItems() {
      try {
        const data = await fetchMyLostItems();
        this.myLostItems = data.content || data;
      } catch (e) {
        alert(e.message);
      }
    },
    async loadMyInquiries() {
      try {
        const data = await fetchMyInquiries();
        this.myInquiries = data.content || data;
      } catch (e) {
        alert(e.message);
      }
    },
    async updateInfo() {
      try {
        await updateUserInfo(this.userInfo);
        alert("정보가 성공적으로 수정되었습니다!");
      } catch (error) {
        alert(error.message || "회원정보 수정 중 문제가 발생했습니다.");
      }
    },
    async withdraw() {
      try {
        const userId = this.$store.state.user?.id;
        if (!userId) {
          alert("로그인 정보가 없습니다.");
          return;
        }
        await deleteUser(userId);
        alert("회원 탈퇴가 완료되었습니다.");
        this.$store.commit("logout");
        this.$router.push("/");
      } catch (error) {
        alert(error.message || "회원 탈퇴 중 문제가 발생했습니다.");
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
  padding-left: 30px;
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
  padding: 40px;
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
  box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 6px; /* 그림자 추가 */
}

.form-container h2 {
  text-align: center;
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

.withdraw-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
  margin: 0 auto;
  width: 800px;
}
.withdraw-button {
  width: calc(100% - 10px);
  background-color: #a1203c;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  padding: 15px 40px;
  cursor: pointer;
  margin-top: 30px;
}
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-container {
  background: white;
  padding: 32px 40px;
  border-radius: 10px;
  text-align: center;
}
.modal-buttons {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  gap: 20px;
}
.modal-buttons button {
  padding: 8px 24px;
  font-size: 15px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}
.modal-buttons button:first-child {
  background: #a1203c;
  color: white;
}
.modal-buttons button:last-child {
  background: #f8f9fa;
}
.inquiry-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px; /* 제목과 상태 사이의 간격 */
}

.inquiry-item span {
  display: inline-block;
}


</style>
