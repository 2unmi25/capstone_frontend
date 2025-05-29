<template>
    <div class="kiosk-main">
      <!-- 우측 상단 QR코드 -->
      <div class="qr-top-right">
        <img :src="qrImageUrl" alt="웹사이트 QR코드" class="qr-img" />
        <div class="qr-label">웹사이트 접속</div>
      </div>
      <!-- 중앙 버튼 영역 -->
      <div class="center-buttons">
        <button class="main-btn find-btn" @click="goToFind">분실물 찾기</button>
        <button class="main-btn put-btn" @click="goToPut">분실물 넣기</button>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: "KioskHome",
    data() {
      return {
        // QR코드 이미지 URL (아래는 예시, 실제로는 동적으로 생성하거나 서버에서 받아올 수 있음)
        qrImageUrl: "https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=https://your-website-url.com"
      };
    },
    methods: {
      goToFind() {
        // 분실물 찾기 페이지로 이동 (라우터 사용 예시)
        this.$router.push("/kiosk/find");
      },
      goToPut() {
        // 분실물 넣기 페이지로 이동
        this.$router.push("/kiosk/put");
      }
    }
  };
  </script>
  
  <style scoped>
  .kiosk-main {
    width: 100%;
    height: 100vh;
    background: #ffffff;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .center-buttons {
    display: flex;
    gap: 60px;
  }
  .main-btn {
    font-size: 4.2rem;
    height: 330px;
    padding: 60px 100px;
    border: none;
    border-radius: 24px;
    cursor: pointer;
    font-weight: bold;
    box-shadow: 0 4px 16px rgba(0,0,0,0.08);
    transition: background 0.2s;
  }
  .find-btn {
    background: #4caf50;
    color: white;
  }
  .put-btn {
    background: #2196f3;
    color: white;
  }
  .qr-top-right {
    position: absolute;
    top: 40px;
    right: 40px;
    text-align: center;
  }
  .qr-img {
    width: 120px;
    height: 120px;
    border-radius: 16px;
    background: white;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }
  .qr-label {
    margin-top: 8px;
    font-size: 1rem;
    color: #333;
  }
  </style>
  
  