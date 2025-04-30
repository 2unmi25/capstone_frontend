<template>
    <div v-if="isVisible" class="modal-backdrop">
    
        <div class="modal-container">
    
            <!-- 헤더 -->
    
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
    
                <div class="image-preview-side">
    
                    <img :src="imagePreview" alt="미리보기" />
    
                </div>
    
                <div class="form-fields">
    
                    <div class="form-group">
    
                        <label>물품명</label>
    
                        <input v-model="form.name" placeholder="예: 검정색 지갑" />
    
                    </div>
    
                    <div class="form-group">
    
                        <label>카테고리</label>
    
                        <!-- 카테고리 선택 -->
    
                        <select v-model.number="form.categoryId">
    
      <option value="1">지갑</option>
    
      <option value="2">전자기기</option>
    
      <option value="3">신분증</option>
    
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
    
                <div class="form-group">
    
                    <label>장소 선택</label>
    
                    <select v-model.number="selectedPlaceId">
  <option disabled value="">장소를 선택하세요</option>
  <option v-for="place in places" :key="place.id" :value="Number(place.id)">
    {{ place.name }}
  </option>
</select>

    
                </div>
    
                <div class="form-group">
    
                    <label>위도</label>
    
                    <input v-model.number="form.latitude" type="number" />
    
                </div>
    
                <div class="form-group">
    
                    <label>경도</label>
    
                    <input v-model.number="form.longitude" type="number" />
    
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
} from "@/api/apiMethod"; // 실제 경로에 맞게 import 경로 조정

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
                categoryId: 1, // 숫자로 변경 (v-model.number 사용)
                description: "",
                latitude: null,
                longitude: null,
                time: "",
                placeIds: [] // 추가!
            },
            places: [], // 장소 목록
            selectedPlaceId: null // 선택한 장소 id
        };
    },
    created() {
        this.fetchPlaces();
    },
    methods: {
        handleFileUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            this.file = file;
            this.imagePreview = URL.createObjectURL(file);
        },

        async uploadImage() {
  if (!this.file) return alert("이미지를 선택해주세요.");
  try {
    const result = await uploadLostItemImage(this.file);
    this.uploadedImageUrls = result; // 배열로 저장
    this.nextStep();
  } catch (err) {
    alert("이미지 업로드 실패");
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
            // 장소 선택 체크 및 placeIds 세팅
            if (this.selectedPlaceId == null || this.selectedPlaceId === "") {
  alert("장소를 선택해주세요.");
  return;
}
this.form.placeIds = [this.selectedPlaceId];

            this.form.placeIds = [this.selectedPlaceId];

            try {
                // 1. 분실물 등록
                const savedItem = await registerLostItem(this.form);

                // 2. 이미지 연결 (배열로 넘기기)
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

        closeModal() {
            this.currentStep = 1;
            this.$emit("close");
        },
    },
};
</script>


<style scoped>
.modal-body.step2 {
    display: flex;
    gap: 20px;
}

.image-preview-side {
    flex: 1;
    max-width: 200px;
}

.image-preview-side img {
    width: 100%;
    border-radius: 8px;
}

.form-fields {
    flex: 2;
}

.btn-prev {
    background: #f0f0f0;
    margin-right: auto;
}

.btn-next {
    background: #4CAF50;
    color: white;
    margin-left: auto;
}

.btn-confirm {
    background: #b22222;
    color: white;
}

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
    padding: 32px 24px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
    min-width: 350px;
    max-width: 90vw;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;
}

.close-button {
    position: absolute;
    top: 16px;
    right: 16px;
    background: none;
    border: none;
    font-size: 1.4em;
    cursor: pointer;
}
</style>
