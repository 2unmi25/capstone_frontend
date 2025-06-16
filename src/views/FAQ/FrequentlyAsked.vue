<template>
  <div class="faq-container">
    <h1>자주 묻는 질문 - <span class="faq-title">FAQ</span></h1>
    <select v-model="selectedType" @change="fetchFaqsByType" class="faq-type-select">
      <option value="ITEM">물건 관련</option>
      <option value="USER">회원 관련</option>
      <option value="ETC">기타</option>
    </select>
    <div v-for="(faq, index) in faqs" :key="index" class="faq-item">
      <div
        class="faq-question"
        @click="toggleAnswer(index)"
        :class="{ active: activeIndex === index }"
      >
        <span class="faq-q">Q:</span>
        <span class="faq-question-text">{{ faq.question }}</span>
        <span class="arrow" :class="{ rotate: activeIndex === index }">&#9662;</span>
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
  color: #a1203c; /* 선호하는 포인트 컬러 적용[1] */
}

.faq-type-select {
  margin-bottom: 20px;
  padding: 8px 12px;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.faq-item {
  border: 1px solid #ddd;
  margin-bottom: 10px;
  border-radius: 6px;
  overflow: hidden;
  background: #fff;
}

.faq-question {
  padding: 15px 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  position: relative;
  background: #fff;
  transition: background 0.2s;
}

.faq-q {
  margin-right: 12px;
  font-weight: bold;
  flex-shrink: 0;
  color: #a1203c; /* 포인트 컬러[1] */
}

.faq-question-text {
  flex: 1 1 auto;
  text-align: left;
  font-size: 1rem;
}

.arrow {
  margin-left: 12px;
  font-size: 1.1rem;
  color: #a1203c;
  transition: transform 0.3s cubic-bezier(.4,2,.6,1);
  flex-shrink: 0;
  align-self: center;
}

.faq-question.active {
  background-color: #f0f0f0;
}

.arrow.rotate {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 15px 18px;
  background-color: #f9f9f9;
  border-top: 1px solid #eee;
  font-size: 0.98rem;
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px);}
  to { opacity: 1; transform: translateY(0);}
}
</style>
