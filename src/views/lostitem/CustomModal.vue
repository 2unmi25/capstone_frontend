<template>
  <div v-if="isVisible" class="modal-backdrop">
    <div class="modal-container">
      <!-- 헤더 -->
      <header class="modal-header">
        <h2>분실물 추가하기</h2>
        <button @click="$emit('close')" class="close-button">X</button>
      </header>

      <!-- 바디 -->
      <section class="modal-body">
        <!-- 1. 이미지 업로드 먼저 -->
        <div class="form-group">
          <label for="image">분실물 사진</label>
          <input id="image" type="file" @change="handleFileUpload" />
          <button @click="uploadImage" class="btn-upload">이미지 업로드</button>
        </div>

        <div v-if="imagePreview">
          <img :src="imagePreview" alt="미리보기" style="max-width: 100%; margin-top: 10px;" />
        </div>

        <!-- 2. 분실물 정보 입력 -->
        <div class="form-group">
          <label>물품명</label>
          <input v-model="form.name" placeholder="예: 검정색 지갑" />
        </div>

        <div class="form-group">
          <label>위도</label>
          <input v-model.number="form.latitude" type="number" placeholder="예: 37.5665" />
        </div>

        <div class="form-group">
          <label>경도</label>
          <input v-model.number="form.longitude" type="number" placeholder="예: 126.9780" />
        </div>

        <div class="form-group">
          <label>분실 날짜</label>
          <input v-model="form.time" type="date" />
        </div>

        <div class="form-group">
          <label>설명</label>
          <textarea v-model="form.description" placeholder="자세한 설명을 입력하세요" rows="3"></textarea>
        </div>

        <div class="form-group">
          <label>카테고리 ID</label>
          <input v-model.number="form.categoryId" type="number" placeholder="예: 1" />
        </div>

        <div class="form-group">
          <label>장소 ID 목록 (콤마로 구분)</label>
          <input v-model="placeInput" placeholder="예: 1,2,3" />
        </div>
      </section>

      <!-- 푸터 -->
      <footer class="modal-footer">
        <button @click="$emit('close')" class="btn-cancel">취소</button>
        <button @click="registerItem" class="btn-confirm">등록</button>
      </footer>
    </div>
  </div>
</template>

<script>
export default {
  name: "CustomModal",
  props: {
    isVisible: { type: Boolean, required: true },
  },
  data() {
    return {
      file: null,
      imagePreview: null,
      uploadedImageUrl: null,
      placeInput: "",
      form: {
        name: "",
        latitude: null,
        longitude: null,
        time: "",
        description: "",
        categoryId: null,
        placeIds: [],
      },
    };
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

      const formData = new FormData();
      formData.append("multipartFile", this.file);

      try {
        const res = await fetch("http://localhost:8081/api/images/upload", {
          method: "POST",
          body: formData,
        });
        if (!res.ok) throw new Error("이미지 업로드 실패");
        this.uploadedImageUrl = await res.text();
        alert("이미지 업로드 성공!");
      } catch (err) {
        console.error(err);
        alert("이미지 업로드 중 오류 발생");
      }
    },
    async registerItem() {
      if (!this.uploadedImageUrl) {
        alert("먼저 이미지를 업로드해주세요.");
        return;
      }

      // 장소 ID 파싱
      if (this.placeInput) {
        this.form.placeIds = this.placeInput
            .split(",")
            .map((v) => parseInt(v.trim()))
            .filter((v) => !isNaN(v));
      }

      try {
        // 1. 분실물 등록
        const res = await fetch("http://localhost:8081/api/items/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(this.form),
        });
        if (!res.ok) throw new Error("분실물 등록 실패");

        const savedItem = await res.json();

        // 2. 이미지 정보 등록
        await fetch("http://localhost:8081/api/images/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            itemId: savedItem.id,
            path: this.uploadedImageUrl,
          }),
        });

        alert("등록이 완료되었습니다!");
        this.$emit("close");
      } catch (err) {
        console.error("등록 실패:", err);
        alert("등록 중 오류 발생");
      }
    },
  },
};
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}
.modal-container {
  background-color: white;
  width: 440px;
  max-height: 90vh;
  padding: 20px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
}

.modal-header {
  display: flex;
  justify-content: space-between;
}

.modal-body {
  margin-top: 20px;
  overflow-y: auto;
  max-height: 60vh;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 6px;
}

.modal-footer {
  display: flex;
  margin-top: 16px;
}

.btn-cancel {
  background-color: #f8f9fa;
  margin-right: auto;
}

.btn-confirm {
  background-color: #b22222;
  color: white;
  margin-left: auto;
}

.btn-upload {
  margin-top: 5px;
  background-color: #007bff;
  color: white;
  border: none;
  padding: 6px 12px;
  cursor: pointer;
}

</style>
