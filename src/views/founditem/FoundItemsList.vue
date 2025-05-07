<template>
  <div class="found-items-container">
    <!-- 검색 필터 영역 -->
    <div class="search-filter-container">
      <div class="filter-row">
        <div class="filter-group">
          <div class="filter-label">기간</div>
          <input type="date" v-model="startDate" class="date-input" />
          <span class="date-separator">~</span>
          <input type="date" v-model="endDate" class="date-input" />
        </div>
        <div class="filter-group">
          <div class="filter-label">분류명</div>
          <input
            type="text"
            v-model="searchKeyword"
            placeholder="검색어 입력"
            class="search-input"
          />
        </div>
      </div>
      <div class="filter-row">
        <div class="filter-group">
          <div class="filter-label">위치</div>
          <select v-model="selectedLocation" class="filter-location">
            <option value="">선택</option>
            <option value="충무관">충무관</option>
            <option value="광개토관">광개토관</option>
            <option value="학술정보원">학술정보원</option>
          </select>
        </div>
        <div class="filter-group">
          <div class="filter-label">카테고리</div>
          <select v-model="selectedCategory" class="filter-category">
            <option value="">선택</option>
            <option value="지갑">지갑</option>
            <option value="귀중품">귀중품</option>
            <option value="화장품">화장품</option>
          </select>
        </div>
      </div>
      <div class="search-row">
        <button class="search-button" @click="searchItems(1)">검색</button>
      </div>
    </div>

    <!-- 보기 전환 버튼 -->
    <div class="view-toggle">
      <button
        @click="viewMode = 'list'"
        :class="{ active: viewMode === 'list' }"
        class="list-view-btn"
      >
        <i class="list-icon">☰</i>
      </button>
      <button
        @click="viewMode = 'grid'"
        :class="{ active: viewMode === 'grid' }"
        class="grid-view-btn"
      >
        <i class="grid-icon">⊞</i>
      </button>
    </div>

    <!-- 리스트 보기 -->
    <div v-if="viewMode === 'list'" class="list-view">
      <table>
        <tbody>
          <tr
            v-for="(item, index) in items"
            :key="item.id"
            @click="goToDetail(item.id)"
            class="item-row"
          >
            <td class="item-number">{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
            <td class="item-image">
              <img :src="item.imageUrl" alt="습득물 이미지" />
            </td>
            <td class="item-name">{{ item.name }}</td>
            <td class="item-date">{{ item.date }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 그리드 보기 -->
    <div v-else class="grid-view">
      <div class="grid-container">
        <div
          v-for="item in items"
          :key="item.id"
          class="grid-item"
          @click="goToDetail(item.id)"
        >
          <div class="item-image-container">
            <img :src="item.imageUrl" alt="습득물 이미지" class="grid-image" />
          </div>
          <div class="item-info">
            <div class="item-date">{{ item.date }}</div>
            <div class="item-name">{{ item.name }}</div>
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
import { fetchFoundItems, searchFoundItems } from '@/api/apiMethod';

export default {
  data() {
    return {
      viewMode: 'list',
      currentPage: 1,
      itemsPerPage: 10,
      startDate: '',
      endDate: '',
      selectedLocation: '',
      selectedCategory: '',
      searchKeyword: '',
      items: [],
      totalPages: 1,
      totalElements: 0,
      lastSearch: null, // 검색 조건 저장
    };
  },
  methods: {
    async fetchItems(page = 1) {
      try {
        const result = await fetchFoundItems(page - 1, this.itemsPerPage);
this.items = (result.content || []).filter(
  item => item && item.id && item.name
);

        this.totalPages = result.totalPages || 1;
        this.totalElements = result.totalElements || 0;
        this.currentPage = (result.number || 0) + 1;
        this.lastSearch = null;
      } catch (error) {
        alert('데이터를 불러오는 중 문제가 발생했습니다.');
      }
    },
    async searchItems(page = 1) {
      try {
        const filters = {
          startDate: this.startDate,
          endDate: this.endDate,
          place: this.selectedLocation,   
          category: this.selectedCategory,
          keyword: this.searchKeyword,
          page: page - 1,
          size: this.itemsPerPage,
        };
        const result = await searchFoundItems(filters);
this.items = (result.content || []).filter(
  item => item && item.id && item.name
);

        this.totalPages = result.totalPages || 1;
        this.totalElements = result.totalElements || 0;
        this.currentPage = (result.number || 0) + 1;
        this.lastSearch = { ...filters };
      } catch (error) {
        alert('검색 중 문제가 발생했습니다.');
      }
    },
    handlePageChange(page) {
      if (this.lastSearch) {
        this.searchItems(page);
      } else {
        this.fetchItems(page);
      }
    },
    goToDetail(id) {
      this.$router.push(`/found-items/${id}`);
    },
  },
   watch: {
    startDate() { this.currentPage = 1; },
    endDate() { this.currentPage = 1; },
    selectedLocation() { this.currentPage = 1; },
    selectedCategory() { this.currentPage = 1; },
    searchKeyword() { this.currentPage = 1; }
  },
  mounted() {
    this.fetchItems();
  },
};
</script>

<style scoped>
.found-items-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

/* 검색 필터 스타일 */

.search-filter-container {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.filter-row {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.filter-label {
  width: 80px;
  font-weight: bold;
}

.date-input {
  width: 150px;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.date-separator {
  margin: 0 15px;
}

.search-input {
  width: 380px;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.filter-group {
  display: flex;
  align-items: center;
  margin-right: 30px;
}

.filter-category {
  width: 400px;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.filter-location {
  width: 370px;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.search-row {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.search-button {
  padding: 10px 40px;
  background-color: #a1203c;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
}

/* 보기 전환 버튼 스타일 */

.view-toggle {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 15px;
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

/* 리스트 보기 스타일 */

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

/* 그리드 보기 스타일 */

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

/* 페이지네이션 */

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
