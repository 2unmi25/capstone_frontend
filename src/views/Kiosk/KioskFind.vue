<template>
  <div class="camera-view">
    <p class="camera-instruction">QR 코드를 인식해주세요</p>
    <div id="reader"></div>

    <button class="back-button" @click="goBack">이전으로</button>
  </div>
</template>


<script>
import { Html5Qrcode } from "html5-qrcode";

export default {
  data() {
    return {
      html5QrCode: null
    };
  },
  mounted() {
    this.startScanner();
  },
  methods: {
    async startScanner() {
      const devices = await Html5Qrcode.getCameras();
      if (!devices.length) {
        alert("카메라를 찾을 수 없습니다.");
        return;
      }

      const webcam = devices[0];
      this.html5QrCode = new Html5Qrcode("reader");

      await this.html5QrCode.start(
          webcam.id,
          {
            fps: 10,
            qrbox: { width: 640, height: 640 } // ✅ 크기 확대
          },
          async (decodedText) => {
            console.log("QR 인식됨:", decodedText);
            await this.html5QrCode.stop();
            this.$router.push("/kiosk/qr/success");
          },
          (err) => {
            console.warn("인식 실패:", err);
          }
      );
    },
    async goBack() {
      if (this.html5QrCode && this.html5QrCode._isScanning) {
        await this.html5QrCode.stop();
      }
      this.$router.back(); // 또는 this.$router.push('/')
    }
  }
};
</script>


<style scoped>
.camera-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: black;
  color: white;
  height: 100vh;
}

.camera-instruction {
  font-size: 22px;
  margin-bottom: 16px;
}

#reader {
  width: 640px;
  height: 640px;
  margin-bottom: 20px;
}

#reader video {
  width: 100% !important;
  height: 100% !important;
  object-fit: contain !important;
  border: 4px solid #00ff00;
  border-radius: 12px;
  background-color: black;
}

/* 이전 버튼 */
.back-button {
  padding: 10px 24px;
  font-size: 16px;
  border: none;
  border-radius: 8px;
  background: #444;
  color: white;
  cursor: pointer;
  transition: background 0.2s ease;
}
.back-button {
  padding: 10px 24px;
  font-size: 16px;
  border: none;
  border-radius: 8px;
  background: #444;
  color: white;
  cursor: pointer;
  transition: background 0.2s ease;

  /* ✅ 아래 여백 줄이기 / 위로 올리기 */
  margin-bottom: 40px;
}


</style>


