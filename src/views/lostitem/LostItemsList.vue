<template>
  <div class="lost-items-container">
    <!-- 검색/필터 영역 -->
    <div class="search-filter-container">
      <input type="date" v-model="startDate" />
      <input type="date" v-model="endDate" />
      <input type="text" v-model="searchKeyword" placeholder="검색어 입력" />
      <select v-model="selectedLocation">
        <option value="">위치 선택</option>
        <option value="충무관">충무관</option>
        <option value="광개토관">광개토관</option>
        <option value="학술정보원">학술정보원</option>
      </select>
      <select v-model="selectedCategory">
        <option value="">카테고리 선택</option>
        <option value="지갑">지갑</option>
        <option value="귀중품">귀중품</option>
        <option value="화장품">화장품</option>
      </select>
      <button @click="searchItems(1)">검색</button>
    </div>

    <!-- 분실물 테이블 -->
    <table class="lost-items-table">
      <thead>
        <tr>
          <th>#</th>
          <th>이미지</th>
          <th>분실물명</th>
          <th>날짜</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in items" :key="item.id" @click="goToDetail(item.id)">
          <td>{{ (currentPage - 1) * itemsPerPage + index + 1 }}</td>
          <td>
            <img :src="item.image" alt="분실물 이미지" style="width:60px; height:60px; object-fit:cover;" />
          </td>
          <td>{{ item.name }}</td>
          <td>{{ item.date }}</td>
        </tr>
      </tbody>
    </table>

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
import { fetchLostItems, searchLostItems } from '@/api/apiMethod';

export default {
  name: 'LostItemList',
  data() {
    return {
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
      lastSearch: null, // 마지막 검색 조건 저장
    };
  },
  methods: {
    async fetchItems(page = 1) {
      try {
        const result = await fetchLostItems(page - 1, this.itemsPerPage);
        this.items = result.content || [];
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
          location: this.selectedLocation,
          category: this.selectedCategory,
          keyword: this.searchKeyword,
          page: page - 1,
          size: this.itemsPerPage,
        };
        const result = await searchLostItems(filters);
        this.items = result.content || [];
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
      this.$router.push(`/lost-items/${id}`);
    },
  },
  mounted() {
    this.fetchItems();
  },
};
</script>

<style scoped>
.lost-items-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 30px;
}

.search-filter-container {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  align-items: center;
}

.lost-items-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}
.lost-items-table th, .lost-items-table td {
  border: 1px solid #eee;
  padding: 12px;
  text-align: center;
}
.lost-items-table th {
  background: #f8f9fa;
}

.lost-items-table tr {
  cursor: pointer;
  transition: background 0.2s;
}
.lost-items-table tr:hover {
  background: #f3e8ed;
}

.pagination {
  display: flex;
  justify-content: center;
  gap: 6px;
}
.pagination button {
  border: none;
  background: #eee;
  padding: 6px 14px;
  border-radius: 4px;
  font-size: 15px;
  cursor: pointer;
}
.pagination button.active {
  background: #a1203c;
  color: #fff;
}
</style>
