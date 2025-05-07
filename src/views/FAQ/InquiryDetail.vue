<template>
  <div class="qna-detail-container">
    <div class="qna-header">
      <h2>{{ inquiry.title }}</h2>
      <div class="meta-info">
        <span>작성자: {{ inquiry.userName }}</span>
        <span>작성일: {{ formatDate(inquiry.createdAt) }}</span>
        <span v-if="inquiry.answeredAt">답변일: {{ formatDate(inquiry.answeredAt) }}</span>
      </div>
    </div>

    <div class="qna-content">
      <div class="question-section">
        <h3>문의 내용</h3>
        <pre>{{ inquiry.content }}</pre>
        <div v-if="inquiry.attachments.length" class="attachments">
          <h4>첨부파일</h4>
          <ul>
            <li v-for="file in inquiry.attachments" :key="file.id">
              <a :href="file.url" target="_blank">{{ file.originalName }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="answer-section" v-if="inquiry.answer">
        <h3>관리자 답변</h3>
        <pre>{{ inquiry.answer }}</pre>
      </div>

      <div class="answer-status" v-else>
        <p>📢 답변 처리 중입니다. 조금만 기다려주세요.</p>
      </div>
    </div>

    <div class="action-buttons">
      <button class="btn-list" @click="$router.push('/mypage')">목록으로</button>
      <button class="btn-edit" @click="editInquiry" v-if="isOwner">수정하기</button>
    </div>
  </div>
</template>

<script>
import { fetchQnaDetail, fetchCurrentUser } from '@/api/apiMethod';
import { formatDate } from '@/utils/utils';

export default {
  props: ['id'],
  data() {
    return {
      inquiry: {
        title: '',
        content: '',
        createdAt: '',
        answeredAt: null,
        answer: '',
        attachments: [],
        userName: '',
        userId: null
      },
      currentUser: null
    }
  },
  computed: {
    isOwner() {
      return this.currentUser?.id === this.inquiry.userId;
    }
  },
  async created() {
    try {
      const [inquiryRes, userRes] = await Promise.all([
        fetchQnaDetail(this.id),
        fetchCurrentUser() // 사용자 정보 가져오는 API
      ]);
      
      this.inquiry = inquiryRes;
      this.currentUser = userRes;
    } catch (error) {
      console.error('Error:', error);
      alert('문의 내용을 불러오는 데 실패했습니다.');
    }
  },
  methods: {
    formatDate,
    editInquiry() {
      this.$router.push(`/qna/${this.id}/edit`);
    }
  }
}
</script>

<style scoped>
.qna-detail-container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1.5rem;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.qna-header {
  border-bottom: 2px solid #eee;
  padding-bottom: 1rem;
  margin-bottom: 1.5rem;
}

.qna-header h2 {
  color: #333;
  margin-bottom: 0.5rem;
}

.meta-info {
  display: flex;
  gap: 1rem;
  color: #666;
  font-size: 0.9rem;
}

.qna-content {
  margin: 2rem 0;
}

pre {
  white-space: pre-wrap;
  line-height: 1.6;
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #eee;
}

.attachments {
  margin-top: 1rem;
}

.attachments a {
  color: #b22222;
  text-decoration: none;
}

.attachments a:hover {
  text-decoration: underline;
}

.answer-section {
  margin-top: 2rem;
  padding: 1rem;
  background: #e3f2fd;
  border-radius: 6px;
}

.answer-status {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #fff3cd;
  border-radius: 6px;
  color: #856404;
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.btn-list {
  background: #6c757d;
  color: white;
}

.btn-edit {
  background: #b22222;
  color: white;
}

button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: opacity 0.2s;
}

button:hover {
  opacity: 0.9;
}
</style>
