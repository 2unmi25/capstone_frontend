<template>
  <div class="info-container">
    <h2>AI 분석 결과</h2>
    <p><strong>이름:</strong> {{ name }}</p>
    <p><strong>설명:</strong> {{ description }}</p>
    <p><strong>카테고리:</strong> {{ category }}</p>
    <button @click="$router.push('/kiosk')">처음으로</button>
  </div>
</template>

<script>
export default {
  name: 'InfoPut',
  computed: {
    name() {
      return this.$route.query.name || '없음';
    },
    description() {
      return this.$route.query.description || '없음';
    },
    category() {
      return this.$route.query.category || '없음';
    },
  },
};
</script>

<style scoped>
.info-container {
  padding: 30px;
  font-size: 18px;
}
</style>
