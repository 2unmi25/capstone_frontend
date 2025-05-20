<template>
  <section class="faq-manager">
    <div class="top-bar">
      <nav class="type-nav">
        <button
          v-for="type in types"
          :key="type.value"
          @click="selectType(type.value)"
          :class="{ active: selectedType === type.value }"
        >
          {{ type.label }}
        </button>
      </nav>
      <button class="add-btn" @click="showCreateModal = true">추가</button>
    </div>

    <table class="faq-table" v-if="faqs.length > 0">
      <thead>
        <tr>
          <th>질문</th>
          <th>답변</th>
          <th>삭제</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="faq in faqs" :key="faq.id">
          <td>{{ faq.question }}</td>
          <td>{{ faq.answer }}</td>
          <td><button @click="deleteFAQ(faq.id)">삭제</button></td>
        </tr>
      </tbody>
    </table>
    <p v-else>FAQ가 없습니다.</p>

    <!-- FAQ 생성 모달 -->
    <div class="modal" v-if="showCreateModal">
      <div class="modal-content">
        <h3>FAQ 추가</h3>
        <form @submit.prevent="createFAQ">
          <input v-model="newFAQ.question" placeholder="질문" required />
          <input v-model="newFAQ.answer" placeholder="답변" required />
          <select v-model="newFAQ.questionType" required>
            <option disabled value="">타입 선택</option>
            <option value="ITEM">분실물</option>
            <option value="USER">회원</option>
            <option value="ETC">기타</option>
          </select>
          <div class="modal-buttons">
            <button type="submit">등록</button>
            <button type="button" @click="showCreateModal = false">취소</button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script>
import {
  getFAQListByType,
  deleteFAQById,
  createFAQEntry,
} from "@/api/apiMethod";

export default {
  data() {
    return {
      faqs: [],
      selectedType: "ITEM",
      types: [
        { value: "ITEM", label: "분실물" },
        { value: "USER", label: "회원" },
        { value: "ETC", label: "기타" },
      ],
      showCreateModal: false,
      newFAQ: {
        question: "",
        answer: "",
        questionType: "",
      },
    };
  },
  methods: {
    async fetchFAQs() {
      try {
        const res = await getFAQListByType(this.selectedType);
        this.faqs = res.content || [];
      } catch {
        alert("FAQ 조회 중 오류 발생");
      }
    },
    selectType(type) {
      this.selectedType = type;
      this.fetchFAQs();
    },
    async deleteFAQ(id) {
      if (confirm("정말 삭제하시겠습니까?")) {
        try {
          await deleteFAQById(id);
          this.fetchFAQs();
        } catch {
          alert("삭제 실패");
        }
      }
    },
    async createFAQ() {
      try {
        await createFAQEntry(this.newFAQ);
        alert("FAQ가 추가되었습니다");
        this.showCreateModal = false;
        this.resetNewFAQ();
        this.fetchFAQs();
      } catch {
        alert("FAQ 생성 중 오류 발생");
      }
    },
    resetNewFAQ() {
      this.newFAQ = {
        question: "",
        answer: "",
        questionType: "",
      };
    },
  },
  mounted() {
    this.fetchFAQs();
  },
};
</script>

<style scoped>
.faq-manager {
  padding: 1rem;
  max-width: 1000px;
  margin: auto;
}
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.type-nav button {
  margin-right: 10px;
  padding: 5px 10px;
}
.type-nav .active {
  font-weight: bold;
  background: #eee;
}
.add-btn {
  background-color: #4caf50;
  color: white;
  padding: 5px 10px;
  border: none;
}
.faq-table {
  width: 100%;
  margin-top: 20px;
  border-collapse: collapse;
}
.faq-table th,
.faq-table td {
  border: 1px solid #ccc;
  padding: 8px;
}
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-content {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  width: 400px;
}
.modal-content input,
.modal-content select {
  width: 100%;
  margin-bottom: 10px;
  padding: 8px;
}
.modal-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
