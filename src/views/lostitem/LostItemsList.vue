<template>
  <div class="found-items-container">
    <!-- 검색 필터 영역 (Grid 버전) -->
    <div class="search-filter-container">
      <div class="filter-grid">
        <!-- 첫 번째 행: 기간 + 검색어 -->
        <div class="filter-label">기간</div>
        <div class="filter-field date-group">
          <input type="date" v-model="startDate" class="filter-input" />
          <span class="date-separator">~</span>
          <input type="date" v-model="endDate" class="filter-input" />
        </div>
        
        <div class="filter-label">검색어</div>
        <div class="filter-field">
          <input
            type="text"
            v-model="searchKeyword"
            placeholder="검색어 입력"
            class="filter-input"
          />
        </div>

        <!-- 두 번째 행: 위치 + 카테고리 -->
        <div class="filter-label">위치</div>
        <div class="filter-field">
          <select v-model="selectedLocation" class="filter-select">
            <option value="">선택</option>
            <option
              v-for="place in places"
              :key="place.id"
              :value="place.id"
            >
              {{ place.name }}
            </option>
          </select>
        </div>
        
        <div class="filter-label">카테고리</div>
        <div class="filter-field">
          <select v-model="selectedCategory" class="filter-select">
            <option value="">선택</option>
            <option
              v-for="category in categories"
              :key="category.id"
              :value="category.id"
            >
              {{ category.name }}
            </option>
          </select>
        </div>

        <!-- 검색 버튼: 전체 그리드 폭 차지 -->
        <div class="search-row">
          <button class="search-button" @click="searchItems">검색</button>
        </div>
      </div>
    </div>

    <!-- 보기 전환 버튼 -->
    <div class="view-toggle">
      <button
        @click="viewMode = 'list'"
        :class="{ active: viewMode === 'list' }"
        class="list-view-btn"
      >
        <font-awesome-icon :icon="['fas', 'list']" />
      </button>
      <button
        @click="viewMode = 'grid'"
        :class="{ active: viewMode === 'grid' }"
        class="grid-view-btn"
      >
        <font-awesome-icon :icon="['far', 'square-plus']" />
      </button>
      <button
        @click="$router.push('/write')"
        class="write-button"
        style="
          width: 100px;
          height: auto;
          padding: 7px 12px;
          background-color: #a1203c;
          color: white;
          border-radius: 4px;
          font-size: 16px;
        "
      >
        글쓰기✏️
      </button>
    </div>

    <!-- 리스트 보기 -->
    <div v-if="viewMode === 'list'" class="list-view">
      <table>
        <tbody>
          <tr
            v-for="(post) in displayItems"
            :key="post.id"
            @click="goToDetail(post.id)"
            class="item-row"
          >
          
            <td class="item-image">
              <img :src="post.imagePath" alt="습득물 이미지" />
            </td>
            <td class="item-name">{{ post.title }}</td>
            <td class="item-date">{{ formatDate(post.createdAt) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 그리드 보기 -->
    <div v-else class="grid-view">
      <div class="grid-container">
        <div
          v-for="post in displayItems"
          :key="post.id"
          class="grid-item"
          @click="goToDetail(post.id)"
        >
          <div class="item-image-container">
            <img :src="post.imagePath" alt="습득물 이미지" class="grid-image" />
          </div>
          <div class="item-info">
            <div class="item-name">{{ post.title }}</div>
            <div class="item-date">{{ formatDate(post.createdAt) }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 페이지네이션 -->
    <div class="pagination">
      <button
        v-for="page in totalPages"
        :key="page"
        @click="handlePageChange(page)"
        :class="{ active: currentPage === page }"
      >
        {{ page }}
      </button>
    </div>
  </div>
</template>


<script>
import { fetchPosts, fetchPlaces, fetchCategories } from '@/api/apiMethod';

export default {
  data() {
    return {
      viewMode: "list",
      currentPage: 1,
      itemsPerPage: 10,
      startDate: "",
      endDate: "",
      selectedLocation: "",  // ID (Long) 또는 "" (전체)
      selectedCategory: "",  // ID (Long) 또는 "" (전체)
      searchKeyword: "",
      posts: [],
      places: [],
      categories: [],
      totalElements: 0,
      totalPages: 1,
      lastSearchParams: {}
    };
  },

  computed: {
    displayItems() {
      return this.posts;
    }
  },
  methods: {
    async fetchInitialData() {
      try {
        [this.places, this.categories] = await Promise.all([
          fetchPlaces(),
          fetchCategories()
        ]);
      } catch (error) {
        alert('필수 데이터를 불러오지 못했습니다.');
      }
    },

    async fetchPostsList(params = {}) {
      try {
        // null, undefined, 빈 문자열 파라미터 제거
        const filteredParams = {};
        Object.entries({
          page: this.currentPage - 1,
          size: this.itemsPerPage,
          placeId: this.selectedLocation,
          categoryId: this.selectedCategory,
          keyword: this.searchKeyword,
          startDate: this.startDate,
          endDate: this.endDate,
          ...params
        }).forEach(([key, value]) => {
          if (value !== null && value !== undefined && value !== "") {
            filteredParams[key] = value;
          }
        });

        const response = await fetchPosts(filteredParams);
        this.posts = response.content || [];
        this.totalPages = response.totalPages || 1;
        this.totalElements = response.totalElements || 0;
      } catch (error) {
        alert(error.message);
      }
    },

    async searchItems() {
  this.currentPage = 1;
  this.lastSearchParams = {
    placeId: this.selectedLocation,
    categoryId: this.selectedCategory,
    keyword: this.searchKeyword,
    startDate: this.startDate,
    endDate: this.endDate
  };
  await this.fetchPostsList(this.lastSearchParams);
},

    async handlePageChange(page) {
      this.currentPage = page;
      await this.fetchPostsList(this.lastSearchParams);
    },

    formatDate(dateString) {
      return dateString ? dateString.slice(0, 10) : '';
    },

    goToDetail(postId) {
      this.$router.push(`/lost-items/${postId}`);
    }
  },
  async mounted() {
    await this.fetchInitialData();
    this.fetchPostsList();
  }
};
</script>

<style scoped>
.found-items-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

/* 검색 필터 영역 - CSS Grid 적용 */
.search-filter-container {
  background: #f9f9f9;
  border-radius: 12px;
  padding: 32px 24px;
}

.filter-grid {
  display: grid;
  grid-template-columns: 80px 1fr  80px 1fr; /* 중간에 60px 빈 열 추가 */
  grid-template-rows: auto auto auto;
  gap: 20px 20px;
  align-items: center;
  max-width: 1000px;
  margin: 0 auto;
}

.filter-label {
  text-align: right;
  font-weight: bold;
  padding-right: 15px;
}

.filter-field {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-input,
.filter-select {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.date-separator {
  margin: 0 5px;
}

.search-row {
  grid-column: 1 / -1;
  text-align: center;
  margin-top: 15px;
}

.search-button {
  padding: 7px 35px;
  background-color: #a1203c;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 18px;
  cursor: pointer;
}

/* --------- 이하 기존 검색창 이외의 스타일은 그대로 유지 --------- */

.view-toggle {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 15px;
  margin-top: 20px;
}

.view-toggle button {
  width: 40px;
  height: 40px;
  margin-left: 10px;
  border: 1px solid #ddd;
  background-color: #f5f5f5;
  cursor: pointer;
}

.view-toggle button.active {
  background-color: #e0e0e0;
  border-color: #ccc;
}

.write-button:hover {
  background-color: #a1203c;
}

.list-view table {
  width: 100%;
  border-collapse: collapse;
}

.item-row {
  
  border-bottom: 1px solid #eee;
  cursor: pointer;
}

.item-row:hover {
  background-color: #f9f9f9;
}

.item-number {
  width: 50px;
  text-align: center;
}

.item-image {
  width: 80px;
}

.item-image img {
  width: 60px;
  height: 60px;
  object-fit: cover;
}

.item-name {
  padding: 15px;
}

.item-date {
  width: 150px;
  text-align: right;
  padding-right: 15px;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.grid-item {
  background-color: #f0f0f0;
  border-radius: 5px;
  overflow: hidden;
  cursor: pointer;
}

.item-image-container {
  height: 150px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.grid-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.item-info {
  padding: 10px;
}

.item-info .item-date {
  font-size: 0.8em;
  color: #666;
  text-align: left;
}

.item-info .item-name {
  font-weight: bold;
  padding: 5px 0;
  text-align: left;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

.pagination button {
  width: 30px;
  height: 30px;
  margin: 0 5px;
  border: 1px solid #ddd;
  background-color: white;
  cursor: pointer;
}

.pagination button.active {
  background-color: #f0f0f0;
  font-weight: bold;
}
</style>

