<template>
  <div class="info-wrapper">
    <div class="info-container">
      <h2 class="title">습득물 정보</h2>

      <div class="form-fields">
        <div class="form-group">
          <label>물품명</label>
          <input type="text" :value="name" />
        </div>

        <div class="form-group">
          <label>카테고리</label>
          <input type="text" :value="category" />
        </div>

        <div class="form-group">
          <label>설명</label>
          <textarea :value="description" rows="3" ></textarea>
        </div>
      </div>

      <div class="button-group">
        <button class="nav-button" @click="$router.push('/kiosk/put')">이전</button>
        <button class="btn-confirm" @click="goToLocationPage">다음</button>
      </div>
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
  methods: {
    goToLocationPage() {
      this.$router.push({
        path: '/kiosk/LocationPut',
        query: {
          name: this.name,
          description: this.description,
          category: this.category
        }
      });
    }
  }
};
</script>

<style scoped>
.info-wrapper {
  background-color: #f0f4f8;
  padding: 50px;
  border-radius: 20px;
  max-width: 700px;
  margin: 80px auto;
  position: relative;
}

.title {
  font-size: 2em;
  margin-top: 15px;
  margin-bottom: 45px;
  font-weight: bold;
  text-align: center;
}

.form-fields .form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  margin-bottom: 12px;
  font-size: 18px;
  font-weight: 450;
}

.form-group input,
.form-group textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ccc;
  font-size: 1em;
  background: #ffffff;
}

.button-group {
  display: flex;
  justify-content: space-between;
  margin-top: 50px;
}

.nav-button,
.btn-confirm {
  padding: 10px 24px;
  font-size: 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.nav-button {
  background-color: #d3d3d3;
  color: #333;
}

.btn-confirm {
  background-color: #a1203c;
  color: white;
}

.nav-button:hover,
.btn-confirm:hover {
  opacity: 0.85;
}
</style>