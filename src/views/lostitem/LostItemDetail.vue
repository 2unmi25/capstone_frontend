<template>
  <div class="Lost-detail-container" v-if="post">
    <div class="detail-header">
      <h2>{{ post.title }}</h2>
      <div class="meta">
        <span class="edit-btn" @click="goEdit">수정</span>
        <span class="delete-btn" @click="onDelete">삭제</span>
        <span class="created-at">{{ formatDate(post.createdAt) }}</span>
        <span v-if="post.updatedAt !== post.createdAt" class="updated-at">
          (수정: {{ formatDate(post.updatedAt) }})
        </span>
      </div>
    </div>

    <div class="detail-main">
      <div class="image-col">
        <img :src="post.imagePath" alt="이미지" class="detail-image" />
      </div>
      <div class="item-info" v-if="item">
  <div class="info-row">
    <div class="info-label">물품명</div>
    <div class="info-value">{{ item.name }}</div>
  </div>
  <div class="info-row">
    <div class="info-label">특징</div>
    <div class="info-value">{{ item.description }}</div>
  </div>
  <div class="info-row">
    <div class="info-label">분실 위치</div>
    <div class="info-value">
      {{ Array.isArray(item.places) ? item.places.map(p => p.name).join(', ') : item.places }}
    </div>
  </div>
</div>
    </div>

    <div class="detail-content">{{ post.content }}</div>
    <CommentSection v-if="post" :postId="post.id" />
  </div>
  <div v-else>로딩 중...</div>
</template>

<script>
import { fetchLostPostById, fetchItemById, deleteLostPostById } from '@/api/apiMethod';
import CommentSection from '@/components/etc/CommentSection.vue';

export default {
  components: { CommentSection },
  data() {
    return {
      post: null,
      item: null
    };
  },
  async created() {
    try {
      const id = this.$route.params.id;
      const post = await fetchLostPostById(id);
      this.post = post;
      if (post.itemId) {
        this.item = await fetchItemById(post.itemId);
      }
    } catch (e) {
      alert('상세 정보를 불러오지 못했습니다.');
    }
  },
  methods: {
    formatDate(dt) {
      if (!dt) return '';
      const d = new Date(dt);
      return d.toLocaleString();
    },
    goEdit() {
      this.$router.push(`/Lost-items/${this.post.id}/edit`);
    },
    async onDelete() {
      if (confirm('정말 삭제하시겠습니까?')) {
        try {
          await deleteLostPostById(this.post.id);
          alert('삭제되었습니다.');
          this.$router.push('/Lost-items');
        } catch (e) {
          alert('삭제에 실패했습니다.');
        }
      }
    }
  }
};
</script>

<style scoped>
.Lost-detail-container {
max-width: 900px;
margin: 0 auto;
padding: 40px 20px;
}
.detail-header {
display: flex;
align-items: center;
justify-content: space-between;
border-bottom: 2px solid #a1203c;
padding-bottom: 20px;
margin-bottom: 30px;
}
.detail-header h2 {
margin: 0;
}
.meta {
display: flex;
gap: 15px;
align-items: center;
font-size: 0.95em;
color: #666;
}
.edit-btn {
color: #a1203c;
cursor: pointer;
font-weight: bold;
}
/* 사진과 아이템 정보 나란히 */
.detail-main {
display: flex;
gap: 40px;
align-items: stretch; /* 높이 맞춤 */
margin-bottom: 30px;
min-height: 260px;
}
.image-col {
flex: 1 1 0;
display: flex;
align-items: center;
justify-content: center;
min-width: 220px;
max-width: 350px;
background: #f8f8f8; /* 배경색 추가 */
border-radius: 8px;
overflow: hidden;
}
.detail-image {
width: 100%;
height: 100%;
max-width: 320px;
max-height: 350px;
object-fit: contain; /* 이미지 전체 보임, 여백 생김 */
display: block;
}
.item-info {
flex: 1 1 0;
background: #f5f5f5;
border-radius: 8px;
padding: 20px;
min-width: 220px;
max-width: 350px;
display: flex;
flex-direction: column;
justify-content: center;
}
.info-row { display: flex; margin-bottom: 20px; font-size: 20px; }
.info-label { width: 100px; font-weight: bold; }
.info-value { flex: 1; }
.detail-content {
font-size: 1.1em;
line-height: 1.6;
margin-bottom: 20px;
}

.delete-btn {
  color: #888;
  cursor: pointer;
  font-weight: bold;
  margin-left: 10px;
}
.delete-btn:hover {
  color: #a1203c;
}
</style>
