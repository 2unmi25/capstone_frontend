<template>
  <div class="container">
    <div class="video-wrapper">
      <video ref="video" autoplay playsinline></video>
      <div class="countdown" v-if="countdown > 0">{{ countdown }}</div>
      <button class="nav-button left" @click="onPrev">이전</button>
      <button class="nav-button center" @click="captureWithDelay">캡처</button>
      <button class="nav-button right" @click="onNext">다음</button>
    </div>
  </div>
</template>

<script>
import { uploadLostItemImage } from "@/api/apiMethod";

export default {
  name: 'WebcamViewer',
  data() {
    return {
      capturedBlob: null,
      countdown: 0,
    };
  },
  mounted() {
    this.startWebcam();
  },
  methods: {
    async startWebcam() {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(device => device.kind === 'videoinput');

        if (videoDevices.length === 0) {
          alert('사용 가능한 카메라가 없습니다.');
          return;
        }

        let selectedDevice = videoDevices[0];
        if (videoDevices.length > 1) {
          selectedDevice =
            videoDevices.find(device => !device.label.toLowerCase().includes('integrated')) || videoDevices[1];
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { deviceId: { exact: selectedDevice.deviceId } },
          audio: false,
        });

        this.$refs.video.srcObject = stream;
      } catch (error) {
        alert('웹캠 접근 실패: 브라우저 설정을 확인해주세요.');
        console.error('웹캠 오류:', error);
      }
    },
    async captureWithDelay() {
      this.countdown = 3;
      const countdownInterval = setInterval(() => {
        this.countdown--;
        if (this.countdown === 0) {
          clearInterval(countdownInterval);

          const canvas = document.createElement('canvas');
          canvas.width = this.$refs.video.videoWidth;
          canvas.height = this.$refs.video.videoHeight;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(this.$refs.video, 0, 0, canvas.width, canvas.height);
          canvas.toBlob((blob) => {
            if (!blob) return alert('캡처에 실패했습니다.');
            this.capturedBlob = new File([blob], 'captured.jpg', { type: 'image/jpeg' });
            alert('캡처 완료');
          }, 'image/jpeg');
        }
      }, 1000);
    },
    async onNext() {
      if (!this.capturedBlob) {
        alert('캡처된 이미지가 없습니다.');
        return;
      }

      try {
        const data = await uploadLostItemImage(this.capturedBlob);

        alert('이미지 업로드 성공!');

        const query = new URLSearchParams(data).toString();
        window.location.href = `/kiosk/InfoPut?${query}`;
      } catch (err) {
        console.error(err);
        alert('이미지 업로드 중 오류 발생');
      }
    },
    onPrev() {
      this.$router.push('/kiosk');
    },
  },
};
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #111;
  height: 100vh;
}
.video-wrapper {
  position: relative;
  width: 720px;
  height: 540px;
}
video {
  width: 100%;
  height: 100%;
  border-radius: 10px;
  background-color: black;
  object-fit: cover;
}
.countdown {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 100px;
  font-weight: bold;
  color: white;
  text-shadow: 0 0 20px black;
  z-index: 10;
}
.nav-button {
  position: absolute;
  bottom: 20px;
  padding: 10px 20px;
  font-size: 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}
.nav-button:hover {
  background-color: white;
}
.nav-button.left {
  left: 20px;
  background-color: rgba(255, 255, 255, 0.85);
}
.nav-button.center {
  left: 50%;
  transform: translateX(-50%);
  background-color: rgba(255, 255, 255, 0.85);
}
.nav-button.right {
  right: 20px;
  background-color: #a1203c;
  color: white;
}
</style>