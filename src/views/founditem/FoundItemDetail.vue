<template>
  <div class="found-item-detail">
    <div v-if="isLoading">로딩 중...</div>
    <div v-else>
      <div class="item-header">
        <h1>{{ item.name }}</h1>
        <div class="item-date">{{ formatDate(item.time) }}</div>
      </div>
      <div class="detail-content">
        <div class="item-image-container">
          <img :src="item.imageUrl" alt="습득물 이미지" class="item-image" />
        </div>
        <div class="item-info-container">
          <h2>{{ item.name }}</h2>
          <div class="info-row">
            <div class="info-label">습득 위치</div>
            <div class="info-value">{{ Array.isArray(item.places) ? item.places.map(p => p.name).join(', ') : item.places }}</div>
          </div>
          <div class="info-row">
            <div class="info-label">습득 시간</div>
            <div class="info-value">{{ formatDetailDate(item.time) }}</div>
          </div>
          <div class="info-row feature-row">
            <div class="info-label">습득물 특징</div>
            <div class="info-value">{{ item.description }}</div>
          </div>
          <div class="item-buttons">
            <button class="owner-verify-button" @click="openModal">
              주인 인증
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 인라인 모달창 -->
    <div v-if="showModal" class="modal-backdrop" @click.self="closeModal">
      <div class="modal-content">
        <div class="modal-header">
          <h3>주인 인증</h3>
          <button class="modal-close" @click="closeModal">&times;</button>
        </div>

        <div class="modal-body">
          <!-- 1페이지: 매칭 목록 선택 -->
          <div v-if="modalPage === 1">
            <p>아래 목록에서 본인의 분실물과 일치하는 항목을 선택해주세요.</p>
            <ul class="matching-list">
              <li v-for="matchItem in matchingItems" :key="matchItem.id">
                <label>
                  <input
                    type="radio"
                    name="matchingItem"
                    :value="matchItem.id"
                    v-model="selectedMatchId"
                  />
                  {{ matchItem.name }}
                </label>
              </li>
              <li>
                <label>
                  <input
                    type="radio"
                    name="matchingItem"
                    value="no-match"
                    v-model="selectedMatchId"
                  />
                  매칭된 나의 분실물이 없습니다.
                </label>
              </li>
            </ul>
          </div>

          <!-- 2페이지: 일련번호/카드번호 입력 (카테고리 0, 2 전용) -->
          <div v-if="modalPage === 2">
            <div v-if="item.categoryId === 0">
              <label>일련번호를 입력해주세요</label>
              <input
                v-model="inputNumber"
                type="text"
                placeholder="예) ABC-1234"
                class="input-field"
              />
            </div>
            <div v-else-if="item.categoryId === 2">
              <label>카드번호를 입력해주세요</label>
              <input
                v-model="inputNumber"
                type="text"
                placeholder="예) 1234-5678-9012-3456"
                class="input-field"
              />
            </div>
          </div>

          <!-- 3페이지: 약관 동의 -->
          <div v-if="modalPage === 3">
            <h4>개인정보 제공 동의</h4>
            <div class="terms-box">
              본인은 습득물 반환을 위해 개인정보 제공에 동의합니다. (예시 약관)
            </div>
            <label class="agree-checkbox">
              <input type="checkbox" v-model="agreed" />
              동의합니다
            </label>
          </div>

          <!-- 4페이지: QR코드 안내 (API로 받은 이미지) -->
          <div v-if="modalPage === 4" class="qr-page">
            <h4>잠금 해제 QR코드</h4>
            <div class="qr-instruction">
              아래 QR코드를 캡처해서 분실물 박스에서 잠금을 해제해주세요.
            </div>
            <div class="qr-code-container">
              <img
                v-if="qrImageUrl"
                :src="qrImageUrl"
                alt="QR 코드"
                class="qr-img"
              />
              <div v-else>QR코드를 불러오는 중입니다...</div>
            </div>
            <div class="qr-url">{{ qrCodeText }}</div>
          </div>
        </div>

        <div class="modal-footer">
          <button @click="closeModal">닫기</button>
          <button v-if="modalPage > 1 && modalPage < 4" @click="goPrevPage">이전</button>
          <button
            v-if="modalPage === 1"
            :disabled="!selectedMatchId"
            @click="handlePage1Next"
          >다음</button>
          <button
            v-if="modalPage === 2"
            :disabled="!inputNumber"
            @click="goToTerms"
          >다음</button>
          <button
            v-if="modalPage === 3"
            :disabled="!agreed"
            @click="goToQr"
          >다음</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { fetchFoundItemDetails, fetchMatchingItems } from '@/api/apiMethod';
import { formatDate, formatDetailDate, getImageUrl } from '@/utils/utils';

export default {
  data() {
    return {
      item: null,
      isLoading: true,
      showModal: false,
      modalPage: 1,
      matchingItems: [],
      selectedMatchId: null,
      inputNumber: '',
      agreed: false,
      qrImageUrl: '', // QR코드 이미지 URL
      qrCodeText: '', // QR코드에 담길 텍스트(예: URL)
    };
  },
  created() {
    const id = this.$route.params.id;
    this.fetchItemDetails(id);
  },
  methods: {
    async fetchItemDetails(id) {
      this.isLoading = true;
      try {
        this.item = await fetchFoundItemDetails(id);
      } catch (error) {
        alert('데이터를 불러오는 중 문제가 발생했습니다.');
      } finally {
        this.isLoading = false;
      }
    },
    formatDate,
    formatDetailDate,
    getImageUrl,
    openModal() {
      this.showModal = true;
      this.modalPage = 1;
      this.selectedMatchId = null;
      this.inputNumber = '';
      this.agreed = false;
      this.qrImageUrl = '';
      this.qrCodeText = '';
      this.loadMatchingItems();
    },
    closeModal() {
      this.showModal = false;
      this.matchingItems = [];
      this.selectedMatchId = null;
      this.inputNumber = '';
      this.agreed = false;
      this.modalPage = 1;
      this.qrImageUrl = '';
      this.qrCodeText = '';
    },
    async loadMatchingItems() {
      try {
        const id = this.$route.params.id;
        this.matchingItems = await fetchMatchingItems(id);
      } catch (error) {
        alert(error.message);
        this.matchingItems = [];
      }
    },
    handlePage1Next() {
      if (this.item.categoryId === 0 || this.item.categoryId === 2) {
        this.modalPage = 2;
      } else {
        this.modalPage = 3;
      }
    },
    goToTerms() {
      if (!this.inputNumber) {
        alert('번호를 입력해주세요.');
        return;
      }
      this.modalPage = 3;
    },
    async goToQr() {
      if (!this.agreed) {
        alert('약관에 동의해주세요.');
        return;
      }
      // QR코드에 담을 텍스트(예: 분실물 상세 페이지 URL)
      this.qrCodeText = `${window.location.origin}/found-item/${this.item.id}`;
      // 실제 QR코드 생성 API 엔드포인트와 파라미터로 교체
      const apiUrl = `https://api.qr-code-generator.com/v1/create?access-token=YOUR_ACCESS_TOKEN`;
      try {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            frame_name: "no-frame",
            qr_code_text: this.qrCodeText,
            image_format: "SVG"
          })
        });
        if (!response.ok) throw new Error('QR코드 생성 실패');
        const data = await response.json();
        // 실제 API 응답에 맞게 아래 줄 수정
        this.qrImageUrl = data.url || data.qr_code_url;
        this.modalPage = 4;
      } catch (error) {
        alert('QR코드 생성 중 오류가 발생했습니다.');
        this.qrImageUrl = '';
      }
    },
    goPrevPage() {
      if (this.modalPage === 4) {
        this.modalPage = 3;
      } else if (this.modalPage === 3 && (this.item.categoryId === 0 || this.item.categoryId === 2)) {
        this.modalPage = 2;
      } else {
        this.modalPage = 1;
      }
    },
  }
};
</script>

<style scoped>
.found-item-detail {
    max-width: 1000px;
    margin: 0 auto;
    padding: 20px;
}
.item-header { margin-bottom: 30px; }
.item-header h1 { font-size: 28px; margin-bottom: 5px; }
.item-date { color: #666; }
.detail-content { display: flex; gap: 30px; }
.item-image-container {
    flex: 1; min-height: 400px; background-color: #e0e0e0;
    display: flex; justify-content: center; align-items: center;
}
.item-info-container { flex: 1; }
.item-info-container h2 { font-size: 24px; margin-bottom: 30px; }
.info-row { display: flex; margin-bottom: 20px; }
.info-label { width: 100px; font-weight: bold; }
.info-value { flex: 1; }
.feature-row { align-items: flex-start; }
.feature-row .info-value { line-height: 1.5; }
.item-buttons { display: flex; gap: 10px; margin-top: 40px; }
.owner-verify-button {
    flex: 1; padding: 15px; background-color: #a1203c; color: white;
    border: none; border-radius: 5px; font-size: 16px; font-weight: bold;
    cursor: pointer; transition: background-color 0.3s;
}
.owner-verify-button:hover { background-color: #a1203c; }
.modal-backdrop {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5); z-index: 1000;
  display: flex; align-items: center; justify-content: center;
}
.modal-content {
  background: #fff; border-radius: 8px; padding: 24px;
  min-width: 320px; max-width: 90vw;
}
.modal-header { display: flex; justify-content: space-between; align-items: center; }
.modal-close { font-size: 24px; border: none; background: none; cursor: pointer; }
.modal-body { margin-top: 16px; }
.matching-list { list-style: none; padding-left: 0; max-height: 300px; overflow-y: auto; margin-top: 10px; }
.matching-list li { margin-bottom: 10px; }
.matching-list label { cursor: pointer; user-select: none; }
.input-field { width: 100%; padding: 8px; margin-top: 5px; }
.terms-box { height: 200px; border: 1px solid #ddd; padding: 10px; overflow-y: auto; margin: 15px 0; }
.agree-checkbox { display: block; margin-top: 10px; }
.modal-footer { display: flex; justify-content: flex-end; margin-top: 24px; gap: 10px; }
.modal-footer button:disabled { opacity: 0.5; cursor: not-allowed; }
.qr-page {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.qr-instruction {
  margin: 16px 0 8px 0;
  font-weight: bold;
  text-align: center;
}
.qr-code-container {
  margin: 16px 0;
  display: flex;
  justify-content: center;
}
.qr-img {
  width: 200px;
  height: 200px;
}
.qr-url {
  font-size: 12px;
  color: #888;
  margin-top: 8px;
  word-break: break-all;
}
</style>
