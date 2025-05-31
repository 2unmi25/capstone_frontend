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
      <!-- 인디케이터 (선택사항) -->
      <div class="indicators">
        <span
          v-for="(_, idx) in totalPages"
          :key="idx"
          :class="{ active: idx === currentPage }"
          @click="goToPage(idx)"
        ></span>
      </div>
    </div>
  </div>
</template>

/* global kakao */
<script>
import { fetchFoundItems } from '@/api/apiMethod';
import { formatDate } from '@/utils/utils';

export default {
  name: 'MainHome',
  data() {
    return {
      mapLoaded: false,
      foundItems: [],
      currentPage: 0, // 현재 페이지 (0부터 시작)
      itemsPerPage: 4, // 한 번에 보여줄 이미지 개수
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
  height: 400px;
  width: 80%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  position: relative;
}

.slider-section {
  margin-top: 20px;
}

.slider-section h3 {
  color: #b22222;
}

.slider {
  display: flex;
  align-items: center;
  justify-content: center;
}

.items {
  display: flex;
  gap: 16px;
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
  font-size: 24px;
  cursor: pointer;
  padding: 0 12px;
}

.arrow:disabled {
  color: #ccc;
  cursor: not-allowed;
}

.indicators {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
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
</style>