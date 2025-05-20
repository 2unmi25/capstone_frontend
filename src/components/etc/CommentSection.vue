<template>
  <div class="comment-section">
    <h4>댓글 ({{ totalElements }})</h4>
    <div v-if="comments.length === 0">아직 댓글이 없습니다.</div>
    <ul>
      <li v-for="comment in comments" :key="comment.id">
        <b>{{ comment.userId }}</b>
        <span class="date">{{ formatDate(comment.createdAt) }}</span>
        <div>{{ comment.content }}</div>
      </li>
    </ul>

    <!-- 페이지네이션 컨트롤 -->
    <div class="pagination" v-if="totalPages > 1">
      <button 
        @click="prevPage" 
        :disabled="currentPage === 0"
      >이전</button>
      <span>{{ currentPage + 1 }} / {{ totalPages }}</span>
      <button 
        @click="nextPage" 
        :disabled="currentPage >= totalPages - 1"
      >다음</button>
    </div>

    <!-- 댓글 입력 폼 -->
    <form @submit.prevent="addComment">
      <input 
        v-model="newComment" 
        placeholder="댓글을 입력하세요" 
        required 
      />
      <button type="submit">등록</button>
    </form>
  </div>
</template>

<script>
import { 
  fetchCommentsByPostId, 
  addCommentToPost 
} from '@/api/apiMethod';

export default {
  props: ['postId'],
  data() {
    return {
      comments: [],
      newComment: '',
      currentPage: 0,      // 현재 페이지 (0부터 시작)
      totalPages: 1,       // 전체 페이지 수
      totalElements: 0,    // 전체 댓글 수
      pageSize: 10          // 페이지 당 댓글 수
    };
  },
  async created() {
    await this.loadComments();
  },
  methods: {
    // 댓글 불러오기
    async loadComments() {
      try {
        const response = await fetchCommentsByPostId(
          this.postId, 
          this.currentPage,
          this.pageSize
        );
        this.comments = response.content;
        this.totalPages = response.totalPages;
        this.totalElements = response.totalElements;
      } catch (error) {
        console.error(error);
      }
    },

    // 날짜 포맷팅
    formatDate(timestamp) {
      return new Date(timestamp).toLocaleString();
    },

    // 댓글 추가
    async addComment() {
      if (!this.newComment.trim()) return;

      try {
        await addCommentToPost({
          postId: this.postId,
          content: this.newComment
        });
        this.newComment = '';
        this.currentPage = 0; // 새 댓글 추가 후 첫 페이지로 초기화
        await this.loadComments();
      } catch (error) {
        console.error(error);
      }
    },

    // 페이지 이동
    prevPage() {
      if (this.currentPage > 0) {
        this.currentPage--;
        this.loadComments();
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages - 1) {
        this.currentPage++;
        this.loadComments();
      }
    }
  }
};
</script>
<style scoped>
.comment-section {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 20px;
  margin-top: 2rem;
}

.comment-section h4 {
  margin: 0 0 1rem 0;
  color: #333;
}

.comment-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.comment-section li {
  padding: 1rem 0;
  border-bottom: 1px solid #f0f0f0;
}

.comment-section li:last-child {
  border-bottom: none;
}

.date {
  color: #666;
  font-size: 0.9em;
  margin-left: 0.5rem;
}

form {
  display: flex;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

button[type="submit"] {
  background: #007bff;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
}

.pagination {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin: 1.5rem 0;
}

.pagination button {
  padding: 0.25rem 0.75rem;
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  cursor: pointer;
}

.pagination button:disabled {
  background: #e9ecef;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
