<template>
  <div class="found-item-detail">
    <div v-if="isLoading">로딩 중...</div>
    <div v-else>
      
      <div class="detail-content">
        <div class="found-item-card">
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
            <div class="info-label">특징</div>
            <div class="info-value">{{ item.description }}</div>
          </div>
          <div class="item-buttons">
            <!-- 반환중 -->
  <template v-if="item.state === 'PENDING'">
    <button class="owner-verify-button" disabled>반환중</button>
    <div class="pending-help">
      본인의 물건인데 반환중이라면 <a @click="$router.push('/qna')">여기</a>를 클릭해주세요
    </div>
  </template>
  <!-- 반환완료 -->
  <template v-else-if="item.state === 'RETURNED'">
    <button class="owner-verify-button" disabled>반환 완료</button>
  </template>
  <!-- 기간 만료 -->
  <template v-else-if="item.state === 'EXPIRED'">
    <button class="owner-verify-button" disabled>기간 만료</button>
  </template>
  <!-- 기본 (NOT_RETURNED 등) -->
  <template v-else>
    <button class="owner-activate-button" @click="openModal">주인 인증</button>
  </template>
          </div>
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
  <li v-for="matchItem in matchingItems" :key="matchItem.id" style="font-size: 18px;">
    <label
      style="display: flex; align-items: center; justify-content: space-between; width: 100%; cursor: pointer; margin-bottom: 15px;"
    >
      <div style="display: flex; align-items: center; gap: 8px;">
        <img
          :src="matchItem.imageUrl"
          alt="분실물 사진"
          style="width: 100px; height: 80px; margin-right: 10px; background: #eee;"
        />
        <span>{{ matchItem.name }}</span>
      </div>
      <!-- 체크박스 (한 번에 한 개만 선택) -->
      <input
        type="checkbox"
        :checked="selectedMatchId === matchItem.id"
        @change="selectedMatchId = matchItem.id"
        style="width: 22px; height: 22px;"
      />
    </label>
  </li>
  <li style="font-size: 18px;">
    <label
      style="display: flex; align-items: center; justify-content: space-between; width: 100%; cursor: pointer;"
    >
      <span>매칭된 나의 분실물이 없습니다.</span>
      <input
        type="checkbox"
        :checked="selectedMatchId === 'no-match'"
        @change="selectedMatchId = 'no-match'"
        style="width: 22px; height: 22px;"
      />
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
    <label>카드번호를 "-"없이 입력해주세요</label>
    <input
      v-model="inputNumber"
      type="text"
      placeholder="예) 1234567812345678"
      class="input-field"
    />
  </div>
  <!-- 확인 버튼 및 결과 메시지 -->
   <div style="display: flex; align-items: center;">
  <span style="flex: 1; min-height: 24px;">
    <template v-if="identifierChecked">
      <span v-if="isIdentifierMatched" style="color:green;">번호가 일치합니다.</span>
      <span v-else style="color:red;">번호가 일치하지 않습니다.</span>
    </template>
  </span>
  <button @click="checkIdentifier" :disabled="!inputNumber">확인</button>
</div>



</div>

          <!-- 3페이지: 약관 동의 -->
          <!-- 3페이지: 약관 동의 -->
<!-- 3페이지: 약관 동의 (프레임 제거, 줄바꿈, 이름 입력으로 변경) -->
<div v-if="modalPage === 3">
  <h4>개인정보 제공 동의</h4>
  <div style="font-size: 1rem; padding: 0; margin: 0; white-space: pre-line;">
    분실물 인수 서약서

    본인은 아래 분실물에 대하여 본인의 소유임을 확인하고, 이에 따라 본 물품을 인수받습니다.<br>
    또한 다음의 사항을 충분히 이해하고 이에 동의합니다.<br><br>

    본인은 인수하는 물품이 본인의 소유임을 확인하며, 허위로 인수할 경우 민사상 손해배상 책임 및 형사처벌(절도, 점유이탈물횡령 등)의 대상이 될 수 있음을 인지하고 있습니다.<br>
    <br>
    타인의 물건임을 알고도 인수한 경우, 「형법」 제360조(점유이탈물횡령죄) 또는 기타 관련 법령에 의거하여 처벌될 수 있음을 인지하고 있습니다.<br>
    <br>
    본인은 인수와 관련하여 허위사실을 기재하거나, 타인의 물건을 본인의 것처럼 인수한 것이 밝혀질 경우, 해당 사건 관련 개인정보(성명, 전화번호, 이메일 등)가 수사기관(경찰 등)에 제공될 수 있음을 동의합니다. <br>
    <br>
    본인은 상기 내용을 모두 숙지하였으며, 사실과 다름없이 작성하였음을 서약합니다.
  </div>
  <div style="margin-top: 16px;">
    <label>
      서명:
      <input
        type="text"
  v-model="inputName"
  placeholder="이름 입력"
  class="signature-input"
      />
    </label>
  </div>
  <div style="display: flex; align-items: center; margin-top: 12px;">
  <span style="flex: 1; min-height: 24px;">
    <template v-if="nameChecked">
      <span v-if="isNameMatched" style="color:green;">이름이 일치합니다.</span>
      <span v-else style="color:red;">이름이 일치하지 않습니다.</span>
    </template>
  </span>
  <button @click="checkName" :disabled="!inputName">확인</button>
</div>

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

        <!-- 모달 하단 버튼 -->
<div class="modal-footer">
  <button
    v-if="modalPage > 1 && modalPage < 4"
    @click="goPrevPage"
    class="prev-btn"
  >이전</button>
  <button
    v-if="modalPage === 1"
    :disabled="!selectedMatchId"
    @click="handlePage1Next"
    class="next-btn"
  >다음</button>
  <button
    v-if="modalPage === 2"
    :disabled="!isIdentifierMatched"
    @click="goToTerms"
    class="next-btn"
  >다음</button>
 <button
  v-if="modalPage === 3"
  :disabled="!nameChecked || !isNameMatched"
  @click="goToQr"
  class="next-btn"
>다음</button>

</div>

      </div>  
    </div>
  </div>
</template>

<script>
import { fetchFoundItemDetails, fetchMatchingItems, fetchUserName, createQrCode } from '@/api/apiMethod';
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
      identifierChecked: false,
      inputName: '', // 사용자가 입력하는 이름
      userName: '',  // 서버에서 받아온 실제 이름
      nameChecked: false,
    isNameMatched: false,
      qrImageUrl: '', // QR코드 이미지 URL
      qrCodeText: '', // QR코드에 담길 텍스트(예: URL)
    };
  },
  created() {
    const id = this.$route.params.id;
    this.fetchItemDetails(id);
  },
  computed: {
  isIdentifierMatched() {
    return this.identifierChecked && (
      this.inputNumber === this.item.identifier 
    );
  }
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
      this.identifierChecked = false;
      this.inputName = '';
      this.userName = '';
      this.qrImageUrl = '';
      this.qrCodeText = '';
      this.loadMatchingItems();
    },
    closeModal() {
      this.showModal = false;
      this.matchingItems = [];
      this.selectedMatchId = null;
      this.inputNumber = '';
      this.identifierChecked = false;
      this.inputName = '';
      this.userName = '';
      this.modalPage = 1;
      this.qrImageUrl = '';
      this.qrCodeText = '';
    },
    checkName() {
    this.isNameMatched = this.inputName === this.userName;
    this.nameChecked = true;
  },
    async loadMatchingItems() {
      try {
        const id = this.$route.params.id;
        const result = await fetchMatchingItems(id);
        this.matchingItems = result.content;
        console.log('매칭 아이템:', this.matchingItems);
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
    this.loadUserName(); 
  }
},
checkIdentifier() {
  // 실제 아이템의 번호와 입력값 비교
  if (this.item.categoryId === 0) {
    this.isIdentifierMatched = 
      this.inputNumber === this.item.identifier; // 실제 필드명 확인 필요
  } else if (this.item.categoryId === 2) {
    this.isIdentifierMatched = 
      this.inputNumber === this.item.identifier; // 실제 필드명 확인 필요
  }
  this.identifierChecked = true;
},

    goToTerms() {
      
      this.modalPage = 3;
      this.loadUserName();
    },
    async loadUserName() {
      
      try {
        this.userName = await fetchUserName();
      } catch (error) {
        alert('이름 정보를 불러오는 데 실패했습니다.');
      }
    },
    async goToQr() {
  if (!this.userName || this.inputName !== this.userName) {
    alert('이름이 일치하지 않습니다.');
    return;
  }
  try {
    const qrBlob = await createQrCode({
      itemId: this.item.id,
      lockerId: 1
    });
    this.qrImageUrl = URL.createObjectURL(qrBlob);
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
.item-header h1 { font-size: 28px; margin-bottom: 5px; }
.item-date { color: #666; }
.detail-content { display: flex; gap: 30px; }
.item-image-container {
  margin-right: 40px;
    width: 400px;
  height: 500px;
  background: #f2f2f2;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.found-item-card {
  width: 1000px;
  margin: 0 auto;
  margin-bottom: 150px;
  padding: 24px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.15);
  display: flex;
  
  align-items: flex-start;
}
.item-image {
  width: 100%;
  height: 100%;
  object-fit: contain ;
  border-radius: 8px;
}
.item-info-container { flex: 1; 
  padding-top: 40px;
  margin-right: 12px;}
.item-info-container h2 { font-size: 26px; margin-bottom: 40px; } 
.info-row { display: flex; margin-bottom: 20px; font-size: 18px; }
.info-label { width: 100px; font-weight: bold; }
.info-value { flex: 1; }
.feature-row { align-items: flex-start; }
.feature-row .info-value { line-height: 1.5; }
.item-buttons { display: flex;
  flex-direction: column;
  gap: 8px; /* 버튼과 안내문 사이 간격 */ margin-top: 40px; }
.owner-verify-button {
    flex: 1; padding: 15px; background-color: gray; color: white;
    border: none; border-radius: 5px; font-size: 20px; font-weight: bold;
   
}
.owner-verify-button:hover { background-color:gray; }
.owner-activate-button {
    flex: 1; padding: 15px; background-color: #a1203c; color: white;
    border: none; border-radius: 5px; font-size: 20px; font-weight: bold;
    cursor: pointer; transition: background-color 0.3s;
}
.owner-activate-button:hover { background-color: #a1203c; }
.modal-backdrop {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5); z-index: 1000;
  display: flex; align-items: center; justify-content: center;
}
.modal-content {
  background: #fff;
  border-radius: 8px;
  padding: 0px 24px 24px 24px;
  min-width: 320px;
  max-width: 480px; /* 가로 넓이 제한 */
  width: 100%;
  box-sizing: border-box;
}

.modal-header { display: flex; justify-content: space-between; align-items: center; font-size: 20px; }
.modal-close { font-size: 24px; border: none; background: none; cursor: pointer; }
.modal-body { margin-top: 16px; }
.matching-list { list-style: none; padding-left: 0; max-height: 300px; overflow-y: auto; margin-top: 10px;  }
.matching-list li:not(:last-child) {
  border-bottom: 1px solid #ddd;
  padding-bottom: 8px;
  margin-bottom: 15px;
}
.matching-list label { cursor: pointer; user-select: none; }
.input-field { width: 100%; padding: 8px; margin-top: 5px; margin-bottom: 10px; }
.agree-checkbox { display: block; margin-top: 10px; }
.modal-footer { display: flex; justify-content:space-between; margin-top: 24px; gap: 10px; }
.modal-footer button:disabled { opacity: 0.5; cursor: not-allowed; }
.modal-footer .prev-btn {
  margin-right: auto;
}
.modal-footer .next-btn {
  margin-left: auto;
}
.modal-footer .prev-btn,
.modal-footer .next-btn {
  font-size: 14px;   /* 글씨 크기 키움 (예: 20px) */
  padding: 4px 16px;   /* 버튼 크기 키움 (상하 16px, 좌우 32px) */
  min-width: 10px;     /* 버튼 최소 너비(선택) */

}
.signature-input {
  height: 36px;          /* 원하는 높이(px, em 등 단위 가능) */
  line-height: 48px;     /* 텍스트가 가운데 오도록 */
  font-size: 1.2em;      /* 글씨도 약간 키우고 싶을 때 */
  padding: 8px 12px;     /* 위아래, 좌우 여백 */
}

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
.pending-help {
  font-size: 13px;
  color: #888;
  margin-top: 8px;
  text-align: right;
}
.pending-help a {
  color: #a1203c;
  text-decoration: underline;
  cursor: pointer;
}

</style>
