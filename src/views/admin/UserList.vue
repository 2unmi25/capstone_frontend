<template>
  <section class="user-list">
    <div class="list-container">
      <h2>회원 목록</h2>

      <table v-if="users.length > 0" class="user-table">
        <thead>
          <tr>
            <th>아이디</th>
            <th>이름</th>
            <th>이메일</th>
            <th>전화번호</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>{{ user.phone }}</td>
          </tr>
        </tbody>
      </table>

      <p v-else>회원 정보가 없습니다.</p>

      <div class="pagination">
        <button @click="prevPage" :disabled="page === 0">이전</button>
        <span>{{ page + 1 }} / {{ totalPages }}</span>
        <button @click="nextPage" :disabled="page >= totalPages - 1">다음</button>
      </div>
    </div>
  </section>
</template>

<script>
import { getUserList } from "@/api/apiMethod";

export default {
  data() {
    return {
      users: [],
      page: 0,
      totalPages: 1,
      size: 10,
    };
  },
  methods: {
    async fetchUsers() {
      try {
        const response = await getUserList(this.page, this.size);
        this.users = response.content;
        this.totalPages = response.totalPages;
      } catch (error) {
        alert("회원 목록을 불러오는 중 오류가 발생했습니다.");
      }
    },
    nextPage() {
      if (this.page < this.totalPages - 1) {
        this.page++;
        this.fetchUsers();
      }
    },
    prevPage() {
      if (this.page > 0) {
        this.page--;
        this.fetchUsers();
      }
    },
  },
  mounted() {
    this.fetchUsers();
  },
};
</script>

<style scoped>
.user-list {
  padding: 1rem;
}
.list-container {
  max-width: 800px;
  margin: 0 auto;
}
.user-table {
  width: 100%;
  border-collapse: collapse;
}
.user-table th,
.user-table td {
  border: 1px solid #ddd;
  padding: 0.5rem;
}
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 1rem;
}
.pagination button {
  margin: 0 0.5rem;
}
</style>