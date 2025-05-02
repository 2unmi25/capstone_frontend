<template>
  <div class="qna-container">
    <h1>1:1 문의하기</h1>
    <input v-model="title" placeholder="제목" />
    <textarea v-model="content" placeholder="문의 내용을 입력하세요"></textarea>
    <button @click="submit">문의 등록</button>
  </div>
</template>

<script>
import { submitInquiry } from '@/api/apiMethod';

export default {
  data() {
    return {
      title: '',
      content: '',
    };
  },
  methods: {
    async submit() {
      try {
        await submitInquiry({ title: this.title, content: this.content });
        alert('문의가 등록되었습니다!');
        this.$router.push('/mypage'); // 문의 내역으로 이동 등
      } catch (e) {
        alert(e.message);
      }
    },
  },
};
</script>

<style scoped>
.qna-container {
  max-width: 600px;
  margin: 40px auto;
  padding: 32px 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
}

.qna-container h1 {
  font-size: 1.8em;
  margin-bottom: 28px;
  font-weight: bold;
  color: #a1203c;
  text-align: center;
}

.qna-container input[type="text"],
.qna-container input[type="email"],
.qna-container input,
.qna-container textarea {
  width: 100%;
  padding: 12px;
  margin-bottom: 18px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1em;
  box-sizing: border-box;
  background: #fafafa;
  transition: border-color 0.2s;
}

.qna-container input:focus,
.qna-container textarea:focus {
  border-color: #a1203c;
  outline: none;
}

.qna-container textarea {
  min-height: 120px;
  resize: vertical;
}

.qna-container button {
  width: 100%;
  padding: 12px;
  background: #a1203c;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 1.1em;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}

.qna-container button:hover {
  background: #a1203c;
}

@media (max-width: 700px) {
  .qna-container {
    padding: 16px 8px;
    max-width: 98vw;
  }
}
</style>