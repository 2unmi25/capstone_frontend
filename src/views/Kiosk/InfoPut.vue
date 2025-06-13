<template>
  <div class="info-container">
    <h2 class="title">AI 분석 결과</h2>

    <div class="form-fields">
      <div class="form-group">
        <label>물품명</label>
        <input type="text" :value="name" disabled />
      </div>

      <div class="form-group">
        <label>카테고리</label>
        <input type="text" :value="category" disabled />
      </div>

      <div class="form-group">
        <label>설명</label>
        <textarea :value="description" rows="3" disabled></textarea>
      </div>

      <button class="btn-confirm" @click="$router.push('/kiosk')">처음으로</button>
    </div>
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
  padding: 32px;
  max-width: 600px;
  margin: 0 auto;
}

.title {
  font-size: 1.6em;
  margin-bottom: 24px;
  font-weight: bold;
}

.form-fields .form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  margin-bottom: 12px;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
  font-size: 1em;
  background: #f8f8f8;
}

.btn-confirm {
  background: #b22222;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  font-size: 1em;
  cursor: pointer;
}
</style>
