<template>
  <div class="edit-container">
    <h2>분실물 수정</h2>
    <form @submit.prevent="onSubmit">
      <div class="form-group">
        <label>제목</label>
        <input v-model="form.title" required />
      </div>
      
      <div class="form-group">
        <label>내용</label>
        <textarea v-model="form.content" required rows="5"></textarea>
      </div>

      <div class="form-group">
        <label>이미지 URL</label>
        <input v-model="form.imagePath" type="url" />
      </div>

      <div class="button-group">
        <button type="button" @click="goBack" class="cancel-btn">취소</button>
        <button type="submit" class="save-btn">저장</button>
      </div>
    </form>
  </div>
</template>

<script>
import { fetchLostPostById, updateLostPost } from '@/api/apiMethod';

export default {
  data() {
    return {
      form: {
        title: '',
        content: '',
        imagePath: ''
      }
    };
  },
  async created() {
    const post = await fetchLostPostById(this.$route.params.id);
    this.form = { ...post };
  },
  methods: {
    async onSubmit() {
      try {
        await updateLostPost(this.$route.params.id, this.form);
        alert('수정되었습니다.');
        this.$router.push(`/Lost-items/${this.$route.params.id}`);
      } catch (e) {
        alert('수정에 실패했습니다.');
      }
    },
    goBack() {
      this.$router.go(-1);
    }
  }
};
</script>

<style scoped>
.edit-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 30px 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.button-group {
  margin-top: 30px;
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.cancel-btn {
  background: #ddd;
}

.save-btn {
  background: #a1203c;
  color: white;
}
</style>
