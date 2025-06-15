<template>
  <div class="info-wrapper">
    <div class="info-container">
      습득물 등록이 완료되었습니다.<br>
      보관함에 습득물을 넣어주세요.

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
    }, 10000); // 10초 후 이동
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
  height: calc(100vh - 400px);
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
