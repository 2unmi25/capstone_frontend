<template>
  <div class="success-page">
    <h1>✅ 인증 성공</h1>
    <p>사물함에서 물건을 가져가세요.</p>
  </div>
</template>

<script>
export default {
  name: "QrSuccess"
};
</script>

<style scoped>
.success-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f5fff5;
  color: #2e7d32;
  font-size: 24px;
}
</style>
