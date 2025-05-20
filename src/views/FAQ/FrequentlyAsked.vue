<template>
  <div class="faq-container">
    <h1>자주 묻는 질문 - <span class="faq-title">FAQ</span></h1>
    <select v-model="selectedType" @change="fetchFaqsByType" class="faq-type-select">
      <option value="ITEM">물건 관련</option>
      <option value="USER">회원 관련</option>
      <option value="ETC">기타</option>
    </select>
    <div v-for="(faq, index) in faqs" :key="index" class="faq-item">
      <div class="faq-question" @click="toggleAnswer(index)" :class="{ active: activeIndex === index }">
  <span class="faq-q">Q:</span>
  <span class="faq-question-text">{{ faq.question }}</span>
  <span class="arrow" :class="{ rotate: activeIndex === index }">▼</span>
</div>

      <div v-if="activeIndex === index" class="faq-answer">
        <span>A:</span> {{ faq.answer }}
      </div>
    </div>
  </div>
</template>

<script>
import { fetchFaqs } from '@/api/apiMethod';

export default {
  name: "FrequentlyAsked",
  data() {
    return {
      faqs: [],
      activeIndex: null,
      selectedType: "ITEM", // 기본값
    };
  },
  created() {
    this.fetchFaqsByType(); // 초기 로딩
  },
  methods: {
    async fetchFaqsByType() {
  try {
    const rawFaqs = await fetchFaqs(this.selectedType);
    const faqArray = Array.isArray(rawFaqs.content) ? rawFaqs.content : [];
    this.faqs = faqArray.filter(faq => faq && faq.question && faq.answer);
    this.activeIndex = null;
  } catch (error) {
    alert(error.message || "FAQ 데이터를 불러오는 중 문제가 발생했습니다.");
  }
},

    toggleAnswer(index) {
      this.activeIndex = this.activeIndex === index ? null : index;
    },
  },
};

</script>


<style scoped>
.faq-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.faq-title {
  font-weight: bold;
}

.faq-item {
  border: 1px solid #ddd;
  margin-bottom: 10px;
}

.faq-question {
  padding: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
}
.faq-q {
  margin-right: 16px;
  flex-shrink: 0;
  font-weight: bold;
}

.faq-question-text {
  flex: 1 1 auto;
  /* 필요하면 text-align: left; 추가 */
}

.arrow {
  margin-left: 16px;
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.faq-question.active {
  background-color: #f0f0f0; /* 활성화된 항목 배경색 */
}

.arrow.rotate {
  transform: rotate(180deg); /* 화살표 회전 */
}

.faq-answer {
  padding: 15px;
  background-color: #f9f9f9; /* 답변 배경색 */
}
.faq-type-select {
  margin-bottom: 20px;
  padding: 8px 12px;
  border-radius: 4px;
  border: 1px solid #ddd;
}

</style>

