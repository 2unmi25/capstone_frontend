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
        <div class="form-group">
          <label for="location">분실 위치</label>
          <input id="location" v-model="localNewItem.location" placeholder="잃어버린 위치를 입력하세요" />
        </div>

        <div class="form-group">
          <label for="date">분실 날짜</label>
          <input id="date" type="date" v-model="localNewItem.date" />
        </div>

        <div class="form-group">
          <label for="image">분실물 사진</label>
          <input id="image" type="file" @change="handleFileUpload" />
        </div>
      </section>

      <!-- 푸터 -->
      <footer class="modal-footer">
        <button @click="$emit('close')" class="btn-cancel">취소</button>
        <button @click="confirm" class="btn-confirm">등록</button>
      </footer>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CustomModal',
  props: {
    isVisible: { type: Boolean, required: true },
    newItem: { type: Object, required: true },
  },
  data() {
    return {
      localNewItem: { ...this.newItem }, // props의 복사본 생성
    };
  },
  watch: {
    newItem: {
      handler(newVal) {
        this.localNewItem = { ...newVal }; // props 변경 시 복사본 업데이트
      },
      immediate: true,
    },
  },
  methods: {
    handleFileUpload(event) {
      this.localNewItem.image = event.target.files[0]; // 로컬 데이터 수정
    },
    confirm() {
      this.$emit('confirm', this.localNewItem); // 부모 컴포넌트로 데이터 전달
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
  width: 400px;
  padding: 20px;
  border-radius: 8px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
}

.modal-header h2 {
  font-size: 18px;
}

.close-button {
  background-color: transparent;
  border: none;
}

.modal-body {
  margin-top: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
}

.form-group input {
  width: calc(100% - 10px);
  padding: 5px;
}

.modal-footer {
  display: flex;
}

.btn-cancel {
   background-color:#f8f9fa;margin-right:auto
}
.btn-confirm{
   background-color:#b22222;color:white;margin-left:auto
}
</style>
