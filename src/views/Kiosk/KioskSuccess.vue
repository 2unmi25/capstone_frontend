<template>
  <div class="info-wrapper">
    <div class="info-container">
      <p>습득물 등록이 완료되었습니다.<br></p>
      <p><strong>1번</strong> 보관함에 넣어주세요.</p>

      <div class="button-group">
        <button class="nav-button" @click="$router.push('/kiosk')">처음으로</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  mounted() {
    setTimeout(() => {
      this.$router.push('/kiosk');
    }, 100000); // 100초 후 이동
  }
}
</script>

<style scoped>
.info-wrapper {
  background-color: #f0f4f8;
  padding: 0px;
  border-radius: 20px;
  max-width: 700px;
  margin: 80px auto;
  height: calc(100vh - 500px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  position: relative;
}

.info-container {
  width: 100%;
}

.info-container p {
  font-size: 20px;
  margin: 10px 0;
}

.button-group {
  margin-top: 40px;
  display: flex;
  justify-content: center;
}

.nav-button {
  background-color: #a1203c;
  border: none;
  padding: 12px 30px;
  border-radius: 8px;
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-top: 30px;
}

.nav-button:hover {
  background-color: #0056b3;
}
</style>
