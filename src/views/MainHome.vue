<template>
  <div class="main-home">
    <!-- 지도 영역 -->
    <div class="map-section" ref="mapContainer">
      <template v-if="!mapLoaded">
        <p>지도를 불러오는 중...</p>
      </template>
    </div>

    <!-- 슬라이더 영역 -->
    <div class="slider-section">
      <h3>현재 보관중인 습득물 현황</h3>
      <div class="slider">
        <button class="arrow left" @click="prev" :disabled="startIndex === 0">&lt;</button>
        <div class="items">
          <div
            v-for="item in visibleItems"
            :key="item.id"
            class="slide"
             @click="$router.push(`/found-items/${item.id}`)"
              style="cursor: pointer;"
          >
            <img
              :src="item.imageUrl || 'https://via.placeholder.com/200x150?text=No+Image'"
              :alt="item.name"
              class="item-image"
            >
            <div class="item-info">
              <p>{{ item.name }}</p>
              <small>{{ formatDate(item.time) }}</small>
            </div>
          </div>
        </div>
        <button class="arrow right" @click="next" :disabled="endIndex >= foundItems.length">&gt;</button>
      </div>
       
    
      <!-- TO-DO 인디케이터 (선택사항) -->
      <div class="indicators">
        <span
          v-for="(_, idx) in totalPages"
          :key="idx"
          :class="{ active: idx === currentPage }"
          @click="goToPage(idx)"
        ></span>
      </div>
      <!-- 게시글 리스트 -->
       <div class="info-section">
    <div class="post-list">
      <h4>최신 분실물 게시글</h4>
      <ul>
        <li v-for="post in posts" :key="post.id" class="post-item"
            @click="$router.push(`/lost-items/${post.id}`)">
          <span class="post-title">{{ post.title }}</span>
          <span class="post-date">{{ formatDate(post.createdAt) }}</span>
        </li>
      </ul>
    </div>
    <!-- FAQ 리스트 -->
    <div class="faq-list">
      <h4>자주 묻는 질문</h4>
      <ul>
        <li v-for="faq in faqs.slice(0,5)" :key="faq.id" class="faq-item"
            @click="$router.push('/faq')">
          <span class="faq-question">{{ faq.question }}</span>
        </li>
      </ul>
    </div>
  </div>
    </div>
  </div>
</template>

/* global kakao */
<script>
import { fetchFoundItems, fetchPosts, fetchAllFaqs } from '@/api/apiMethod';
import { formatDate } from '@/utils/utils';

export default {
  name: 'MainHome',
  data() {
    return {
      mapLoaded: false,
      foundItems: [],
      currentPage: 0, // 현재 페이지 (0부터 시작)
      itemsPerPage: 4, // 한 번에 보여줄 이미지 개수
       posts: [],
      faqs: [],
    };
  },
  computed: {
    startIndex() {
      return this.currentPage * this.itemsPerPage;
    },
    endIndex() {
      return this.startIndex + this.itemsPerPage;
    },
    visibleItems() {
      return this.foundItems.slice(this.startIndex, this.endIndex);
    },
    totalPages() {
      return Math.ceil(this.foundItems.length / this.itemsPerPage);
    },
  },
  created() {
    this.loadFoundItems();
    this.loadPosts();
    this.loadFaqs();

  },
  mounted() {
    if (typeof kakao === 'undefined') {
      const script = document.createElement('script');
      script.onload = () => {
        window.kakao.maps.load(() => this.initMap());
      };
      script.src =
        '//dapi.kakao.com/v2/maps/sdk.js?appkey=f03d4dc640efd3c4a33e619107faa935&autoload=false';
      document.head.appendChild(script);
    } else {
      window.kakao.maps.load(() => this.initMap());
    }
  },
  methods: {
    async loadFoundItems() {
      try {
        // 충분히 많은 데이터를 불러오도록 size를 크게 요청
        const response = await fetchFoundItems(0, 9);
        this.foundItems = response.content || [];
      } catch (error) {
        console.error('습득물 불러오기 실패:', error);
      }
    },
    initMap() {
      const container = this.$refs.mapContainer;
      const options = {
        center: new kakao.maps.LatLng(37.5509, 127.0746), // 세종대학교
        level: 2,
      };
      new kakao.maps.Map(container, options);
      this.mapLoaded = true;
    },
    prev() {
      if (this.currentPage > 0) this.currentPage--;
    },
    next() {
      if (this.endIndex < this.foundItems.length) this.currentPage++;
    },
    goToPage(idx) {
      this.currentPage = idx;
    },
    formatDate,
    async loadPosts() {
      try {
        const response = await fetchPosts({ size: 5 }); // 최신 5개만
        this.posts = response.content || [];
      } catch (e) {
        this.posts = [];
      }
    },
    async loadFaqs() {
      try {
        const response = await fetchAllFaqs();
        this.faqs = response.content || [];
      } catch (e) {
        this.faqs = [];
      }
    },

  },
};
</script>

<style scoped>
.main-home {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.map-section {
  background-color: #e0e0e0;
  height: 500px;
  width: 90%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 80px;
  position: relative;
  border: 1px solid rgba(171, 171, 171, 0.833);
}

.slider-section {
  margin-top: 20px;
  margin-bottom: 100px;
}

.slider-section h3 {
  color: #b22222;
  font-size:30px;
}

.slider {
  display: flex;
  align-items: center;
  justify-content: center;
}

.items {
  display: flex;
  gap: 50px;
  min-width: 600px;
  justify-content: center;
}

.slide {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  padding: 12px;
  width: 200px;
}

.item-image {
  width: 200px;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
}

.item-info {
  margin-top: 8px;
}

.arrow {
  background-color: transparent;
  border: none;
  font-size: 48px;      /* 더 크게 */
  font-weight: 900;     /* 더 굵게 */
  line-height: 1;       /* 세로 정렬 조정 */
  color: #a1203c;       /* 포인트 컬러 (선택) */
  cursor: pointer;
  padding: 0 24px;      /* 좌우 여백도 넉넉하게 */
  transition: color 0.2s, transform 0.1s;
}

.arrow:disabled {
  color: #ccc;
  cursor: not-allowed;
}

.indicators {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 30px;
  margin-bottom: 20px;
}

.indicators span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #ddd;
  cursor: pointer;
  display: inline-block;
}

.indicators span.active {
  background: #b22222;
}
.info-section {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin: 120px 0 280px 0;
  width: 80vw;
  max-width: 1200px;
}

.post-list, .faq-list {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  flex: 1 1 0;
  padding: 24px 16px;
  min-width: 0;
}

.post-list h4, .faq-list h4 {
  margin-bottom: 16px;
  color: #a1203c;
  font-size: 22px;
}

.post-item, .faq-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  font-size: 16px;
}

.post-item:last-child, .faq-item:last-child {
  border-bottom: none;
}

.post-title {
  font-weight: 500;
  color: #333;
  max-width: 70%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.post-date {
  color: #888;
  font-size: 13px;
  margin-left: 8px;
}

.faq-question {
  color: #333;
  font-weight: 500;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.faq-item:hover, .post-item:hover {
  background: #fff3f6;
}

.item-info small {
  color: #888;   /* 연한 회색 */
  font-size: 13px;
}

</style>