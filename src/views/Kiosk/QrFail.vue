<template>
  <div class="fail-page">
    <h1>❌ 인증 실패</h1>
    <p>인증에 실패했습니다. 다시 시도해주세요.</p>
  </div>
</template>

<script>
export default {
  name: "QrFail"
};
</script>

<style scoped>
.fail-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #fff5f5;
  color: #d32f2f;
  font-size: 24px;
}
</style>
