<template>
  <div class="faq-container">
    <h1>자주 묻는 질문 - <span class="faq-title">FAQ</span></h1>
    <div v-for="(faq, index) in faqs" :key="index" class="faq-item">
      <!-- 질문 -->
      <div 
        class="faq-question" 
        @click="toggleAnswer(index)"
        :class="{ active: activeIndex === index }"
      >
        <span>Q:</span> {{ faq.question }}
        <span class="arrow" :class="{ rotate: activeIndex === index }">▼</span>
      </div>
      <!-- 답변 -->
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
    };
  },
  async created() {
    try {
      this.faqs = await fetchFaqs();
    } catch (error) {
      alert(error.message || "FAQ 데이터를 불러오는 중 문제가 발생했습니다.");
    }
  },
  methods: {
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
  justify-content: space-between;
  align-items: center;
}

.faq-question.active {
  background-color: #f0f0f0; /* 활성화된 항목 배경색 */
}

.arrow {
  transition: transform 0.3s ease;
}

.arrow.rotate {
  transform: rotate(180deg); /* 화살표 회전 */
}

.faq-answer {
  padding: 15px;
  background-color: #f9f9f9; /* 답변 배경색 */
}
</style>
