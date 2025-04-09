<template>
    <div class="found-item-detail">
    
        <!-- 상단 제목 및 날짜 -->
    
        <div class="item-header">
    
            <h1>{{ item.name }}</h1>
    
            <div class="item-date">{{ formatDate(item.date) }}</div>
    
        </div>
    
    
    
        <div class="detail-content">
    
            <!-- 왼쪽: 이미지 -->
    
            <div class="item-image-container">
    
                <div class="image-placeholder">습득물 이미지</div>
    
            </div>
    
    
    
            <!-- 오른쪽: 상세 정보 -->
    
            <div class="item-info-container">
    
                <h2>{{ item.name }}</h2>
    
    
    
                <div class="info-row">
    
                    <div class="info-label">습득 위치</div>
    
                    <div class="info-value">{{ item.location }}</div>
    
                </div>
    
    
    
                <div class="info-row">
    
                    <div class="info-label">습득 시간</div>
    
                    <div class="info-value">{{ formatDetailDate(item.date) }}</div>
    
                </div>
    
    
    
                <div class="info-row feature-row">
    
                    <div class="info-label">습득물 특징</div>
    
                    <div class="info-value">{{ item.description }}</div>
    
                </div>
    
    
    
                <div class="item-buttons">
    
                    <button class="like-button">찜?</button>
    
                    <button class="my-lost-button">내 분실물</button>
    
                </div>
    
            </div>
    
        </div>
    
    </div>
</template>

<script>
export default {
  data() {
    return {
      item: null, // 초기값은 null로 설정
    };
  },
  created() {
    // 라우트 파라미터에서 ID를 가져옵니다
    const id = this.$route.params.id;
    this.fetchItemDetails(id); // 서버에서 데이터를 가져오는 메서드 호출
  },
  methods: {
    async fetchItemDetails(id) {
      try {
        const response = await fetch(`https://your-server.com/api/found-items/${id}`); // 실제 API URL로 변경
        if (!response.ok) {
          throw new Error('데이터를 불러오는 데 실패했습니다.');
        }
        const data = await response.json();
        this.item = data; // 서버에서 받은 데이터를 item에 저장
      } catch (error) {
        console.error('Error fetching item details:', error);
        alert('데이터를 불러오는 중 문제가 발생했습니다.');
      }
    },
    formatDate(dateStr) {
      const date = new Date(dateStr);
      return `${date.getFullYear().toString().substring(2)}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getDate().toString().padStart(2, '0')}`;
    },
    formatDetailDate(dateStr) {
      const date = new Date(dateStr);
      return `${date.getFullYear().toString().substring(2)}년 ${date.getMonth() + 1}월 ${date.getDate()}일 ${date.getHours()}:00 경`;
    },
  },
};
</script>

<style scoped>
.found-item-detail {
    max-width: 1000px;
    margin: 0 auto;
    padding: 20px;
}

.item-header {
    margin-bottom: 30px;
}

.item-header h1 {
    font-size: 28px;
    margin-bottom: 5px;
}

.item-date {
    color: #666;
}

.detail-content {
    display: flex;
    gap: 30px;
}

.item-image-container {
    flex: 1;
    min-height: 400px;
    background-color: #e0e0e0;
    display: flex;
    justify-content: center;
    align-items: center;
}

.image-placeholder {
    font-size: 24px;
    color: #555;
}

.item-info-container {
    flex: 1;
}

.item-info-container h2 {
    font-size: 24px;
    margin-bottom: 30px;
}

.info-row {
    display: flex;
    margin-bottom: 20px;
}

.info-label {
    width: 100px;
    font-weight: bold;
}

.info-value {
    flex: 1;
}

.feature-row {
    align-items: flex-start;
}

.feature-row .info-value {
    line-height: 1.5;
}

.item-buttons {
    display: flex;
    gap: 10px;
    margin-top: 40px;
}

.like-button {
    flex: 1;
    padding: 15px;
    background-color: #e0e0e0;
    border: none;
    border-radius: 5px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
}

.my-lost-button {
    flex: 1;
    padding: 15px;
    background-color: #a22;
    color: white;
    border: none;
    border-radius: 5px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
}
</style>
