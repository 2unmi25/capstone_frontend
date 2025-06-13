<template>
  <div class="scanner-container">
    <div id="reader" class="reader"></div>
    <div v-if="result" class="result">{{ result }}</div>
  </div>
</template>

<script>
import { Html5Qrcode } from "html5-qrcode";
import axios from "axios";

export default {
  data() {
    return {
      html5QrCode: null,
      result: null,
      isProcessing: false // 중복 인식 방지
    };
  },
  mounted() {
    this.startScanner();
  },
  beforeUnmount() {
    if (this.html5QrCode && this.html5QrCode._isScanning) {
      this.html5QrCode.stop().then(() => this.html5QrCode.clear());
    }
  },
  methods: {
    async startScanner() {
      try {
        const devices = await Html5Qrcode.getCameras();
        if (devices && devices.length > 0) {
          const webcamDevice =
              devices.find((d) =>
                  d.label.toLowerCase().includes("webcam")
              ) || devices[0];

          this.html5QrCode = new Html5Qrcode("reader");

          await this.html5QrCode.start(
              webcamDevice.id,
              { fps: 10, qrbox: 250 },
              async (decodedText) => {
                if (this.isProcessing) return;
                this.isProcessing = true;

                let token = decodedText;
                try {
                  const url = new URL(decodedText);
                  token = url.searchParams.get("token");
                } catch (e) {
                  // URL이 아닌 경우 그냥 token으로 사용
                }

                await this.verifyToken(token);
              },
              (errorMessage) => {
                // ✅ 빈 블록 방지 (eslint no-empty)
                console.warn("QR 인식 실패:", errorMessage);
              }
          );
        } else {
          this.result = "사용 가능한 카메라가 없습니다.";
        }
      } catch (err) {
        console.error("카메라 시작 오류:", err);
        this.result = "카메라 시작 중 오류 발생.";
      }
    },

    async verifyToken(token) {
      try {
        await axios.get("http://localhost:8081/api/qr/verify", {
          params: { token }
        });

        if (this.html5QrCode && this.html5QrCode._isScanning) {
          await this.html5QrCode.stop();
          await this.html5QrCode.clear();
        }

        this.$router.push("/kiosk/qr/success");
      } catch (error) {
        if (this.html5QrCode && this.html5QrCode._isScanning) {
          await this.html5QrCode.stop();
          await this.html5QrCode.clear();
        }

        this.$router.push("/kiosk/qr/fail");
      }
    }
  }
};
</script>

<style scoped>
.scanner-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: #000;
  color: #fff;
}

.reader {
  width: 320px;
  height: 320px;
  border: 2px solid white;
}

.result {
  margin-top: 20px;
  font-size: 18px;
}
</style>
