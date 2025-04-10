<template>
  <transition name="fade">
    <div v-if="isVisible" class="modal-backdrop">
      <div class="modal-container">
        <!-- 모달 헤더 -->
        <header class="modal-header">
          <slot name="header">모달 제목</slot>
          <button class="close-button" @click="closeModal">X</button>
        </header>

        <!-- 모달 바디 -->
        <section class="modal-body">
          <slot name="body"></slot>
        </section>

        <!-- 모달 푸터 -->
        <footer class="modal-footer">
          <slot name="footer"></slot>
        </footer>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'CustomModal',
  props: {
    isVisible: {
      type: Boolean,
      required: true,
    },
  },
  methods: {
    closeModal() {
      this.$emit('close'); // 부모 컴포넌트로 'close' 이벤트 전달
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

.close-button {
  background-color: transparent;
  border: none;
}

.modal-body {
  margin-top: 20px;
}

.modal-footer {
  margin-top: 20px;
}
</style>
