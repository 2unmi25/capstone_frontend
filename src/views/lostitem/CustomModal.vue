<template>
  <div v-if="isVisible" class="modal-backdrop">
    <div class="modal-container">

      <!-- 헤더: 제목과 X 버튼 한 줄 정렬 -->
      <header class="modal-header">
        <h2>분실물 추가하기</h2>
        <button @click="closeModal" class="close-button">X</button>
      </header>

      <!-- Step 1: 이미지 업로드 -->
      <section v-if="currentStep === 1" class="modal-body">
        <div class="form-group">
          <label>분실물 사진 업로드</label>
          <input type="file" @change="handleFileUpload" />
          <button @click="uploadImage" class="btn-upload">이미지 업로드</button>
        </div>
        <div v-if="imagePreview" class="image-preview">
          <img :src="imagePreview" alt="미리보기" />
        </div>
      </section>

      <!-- Step 2: 기본 정보 입력 -->
      <section v-if="currentStep === 2" class="modal-body step2">
        <div class="image-preview-side" v-if="imagePreview">
          <img :src="imagePreview" alt="미리보기" />
        </div>
        <div class="form-fields">
          <div class="form-group">
            <label>물품명</label>
            <input v-model="form.name" placeholder="예: 검정색 지갑" />
          </div>
          <div class="form-group">
            <label>카테고리</label>
            <select v-model.number="form.categoryId">
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
          </div>
          <div class="form-group">
            <label>설명</label>
            <textarea v-model="form.description" rows="3"></textarea>
          </div>
        </div>
      </section>

      <!-- Step 3: 위치 및 날짜 입력 -->
      <section v-if="currentStep === 3" class="modal-body">
       <div class="form-group page3-checkbox-group">
  <label>장소 선택 (복수 선택 가능)</label>
  <div class="checkbox-list page3-checkbox-list">
    <div v-for="place in places" :key="place.id" class="checkbox-row">
      <label>
        <input
          type="checkbox"
          :value="place.id"
          v-model="form.placeIds"
        />
        <span>{{ place.name }}</span>
      </label>
    </div>
  </div>
</div>

        <div class="form-group">
          <label>분실 날짜</label>
          <input v-model="form.time" type="date" />
        </div>
      </section>

      <!-- 푸터 -->
      <footer class="modal-footer">
        <button v-if="currentStep > 1" @click="prevStep" class="btn-prev">이전</button>
        <button v-if="currentStep < 3" @click="nextStep" class="btn-next">다음</button>
        <button v-if="currentStep === 3" @click="registerItem" class="btn-confirm">등록</button>
      </footer>

    </div>
  </div>
</template>

<script>
import {
  uploadLostItemImage,
  registerLostItem,
  registerLostItemImage
} from "@/api/apiMethod";

export default {
  name: "CustomModal",
  props: {
    isVisible: { type: Boolean, required: true },
  },
  data() {
    return {
      currentStep: 1,
      file: null,
      imagePreview: null,
      uploadedImageUrls: [],
      form: {
        name: "",
        categoryId: 1,
        description: "",
        time: "",
        placeIds: []
      },
      places: [],
      categories: [],
    };
  },
  created() {
    this.fetchPlaces();
    this.fetchCategories();
  },
  methods: {
    mapCategoryToId(categoryName) {
      const categories = {
        '지갑': 1,
        '전자기기': 2,
        '신분증': 3
      };
      return categories[categoryName] || 1;
    },
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (!file) return;
      this.file = file;
      this.imagePreview = URL.createObjectURL(file);
    },
    async uploadImage() {
      if (!this.file) return alert("이미지를 선택해주세요.");
      try {
        const response = await uploadLostItemImage(this.file);
        this.uploadedImageUrls = response.imageUrls;
        this.form = {
          ...this.form,
          name: response.name || '',
          categoryId: this.mapCategoryToId(response.category) || 1,
          description: response.description || ''
        };
        this.nextStep();
      } catch (err) {
        alert("이미지 업로드 실패: " + err.message);
      }
    },
    nextStep() {
      if (this.currentStep === 1 && (!this.uploadedImageUrls || this.uploadedImageUrls.length === 0)) {
        return alert("이미지를 먼저 업로드해주세요.");
      }
      this.currentStep++;
    },
    prevStep() {
      this.currentStep--;
    },
    async registerItem() {
      if (!this.form.placeIds || this.form.placeIds.length === 0) {
        alert("장소를 1개 이상 선택해주세요.");
        return;
      }
      try {
        const savedItem = await registerLostItem(this.form);
        await registerLostItemImage(savedItem.id, this.uploadedImageUrls);
        alert("등록 완료!");
        this.$emit("close");
        this.$emit("item-added");
      } catch (err) {
        alert("등록 실패: " + err.message);
      }
    },
    async fetchPlaces() {
      try {
        const response = await fetch('http://localhost:8081/api/places');
        if (!response.ok) throw new Error('장소 정보를 불러오지 못했습니다.');
        this.places = await response.json();
      } catch (error) {
        alert(error.message);
      }
    },
    async fetchCategories() {
      try {
        const response = await fetch("http://localhost:8081/api/categories");
        if (!response.ok) throw new Error("카테고리를 불러오지 못했습니다.");
        this.categories = await response.json();
      } catch (err) {
        alert("카테고리 로드 실패: " + err.message);
      }
    },
    closeModal() {
      this.currentStep = 1;
      this.$emit("close");
    },
  },
};
</script>

<style scoped>
/* 모달 레이아웃 */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-container {
  background: #fff;
  border-radius: 12px;
  padding: 32px 32px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
  min-width: 350px;
  max-width: 90vw;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
}

/* 헤더: 제목과 X 버튼 한 줄 */
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 18px;
}
.modal-header h2 {
  margin: 0;
  font-size: 1.5em;
}
.close-button {
  background: none;
  border: none;
  font-size: 1.4em;
  cursor: pointer;
  padding: 4px 8px;
}

/* 이미지 미리보기 */
.image-preview,
.image-preview-side {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
}
.image-preview img,
.image-preview-side img {
  max-width: 180px;
  max-height: 180px;
  width: auto;
  height: auto;
  border-radius: 8px;
  display: block;
}

/* Step2 레이아웃 */
.modal-body.step2 {
  display: flex;
  gap: 24px;
}
.image-preview-side {
  flex: 1;
  max-width: 200px;
}
.form-fields {
  flex: 2;
}

/* 입력 폼 간격 및 스타일 */
.form-fields .form-group,
.modal-body .form-group {
  margin-bottom: 28px;
}
.form-group label {
  display: block;
  margin-bottom: 12px;
  font-weight: 500;
}
.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
  font-size: 1em;
}

/* 3페이지 전용 체크박스 그룹 */
.page3-checkbox-group label {
  margin-bottom: 8px;
  font-weight: 600;
}

.page3-checkbox-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(90px, 1fr)); /* 3열 */
  gap: 12px 18px;
  width: 100%;
  margin-top: 4px;
}

.page3-checkbox-list .checkbox-row label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 1em;
  background: #f9f9f9;
  border-radius: 6px;
  padding: 6px 10px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
}

.page3-checkbox-list input[type="checkbox"] {
  accent-color: #a1203c; /* 선호하는 색상 적용[1] */
  width: 18px;
  height: 18px;
}


/* 푸터 버튼 정렬 */
.modal-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 24px;
}
.btn-prev {
  background: #f0f0f0;
  margin-right: auto;
}
.btn-next {
  background: #a1203c;
  color: white;
  margin-left: auto;
}
.btn-confirm {
  background: #b22222;
  color: white;
}

/* 버튼 스타일 */
.btn-upload {
  margin-top: 8px;
  background: #a1203c;
  color: #fff;
  padding: 6px 16px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
 
}

@media (max-width: 600px) {
  .modal-container {
    padding: 16px 6px;
  }
  .modal-body.step2 {
    flex-direction: column;
    gap: 12px;
  }
  .image-preview-side {
    max-width: 100%;
  }
}
</style>
