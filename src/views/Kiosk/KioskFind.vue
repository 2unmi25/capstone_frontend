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
      result: null,
      html5QrCode: null,
    };
  },
  mounted() {
    this.startScanner();
  },
  beforeUnmount() {
    if (this.html5QrCode) {
      this.html5QrCode.stop().then(() => this.html5QrCode.clear());
    }
  },
  methods: {
    async startScanner() {
      try {
        const devices = await Html5Qrcode.getCameras();
        if (devices && devices.length > 0) {
          // 외부 웹캠이 있으면 우선 사용, 없으면 첫 번째 카메라 사용
          const webcamDevice =
              devices.find((device) =>
                  device.label.toLowerCase().includes("webcam")
              ) || devices[0];

          console.log("사용할 카메라:", webcamDevice.label);

          this.html5QrCode = new Html5Qrcode("reader");

          await this.html5QrCode.start(
              webcamDevice.id,
              { fps: 10, qrbox: 250 },
              (decodedText) => {
                console.log("QR 인식 결과:", decodedText);

                let token = decodedText;
                try {
                  const url = new URL(decodedText);
                  token = url.searchParams.get("token");
                } catch (e) {
                  // token 그대로 사용
                }

                this.verifyToken(token);
                this.html5QrCode.stop();
              },
              () => {}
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
        const response = await axios.get(
            "http://localhost:8081/api/qr/verify",
            {
              params: { token },
            }
        );
        this.result = "✅ 인증 성공: " + JSON.stringify(response.data);
      } catch (error) {
        this.result =
            "❌ 인증 실패: " +
            (error.response?.data?.message || error.message);
      }
    },
  },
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
  width: 300px;
  height: 300px;
  border: 2px solid #fff;
}

.result {
  margin-top: 20px;
  font-size: 18px;
}
</style>
