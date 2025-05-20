<template>
  <section class="info-edit-form">
    <div class="form-container">
      <form @submit.prevent="updateInfo">
        <div class="form-group">
          <label for="name">이름</label>
          <input
            id="name"
            type="text"
            v-model="localUserInfo.name"
            placeholder="이름을 입력하세요"
          />
        </div>

        <div class="form-group">
          <label for="phone">전화번호</label>
          <input
            id="phone"
            type="tel"
            v-model="localUserInfo.phone"
            placeholder="'-' 없이 입력하세요"
          />
        </div>

        <button type="submit" class="update-button">수정하기</button>
      </form>
    </div>
  </section>
</template>

<script>
import { updateUserInfo } from "@/api/apiMethod";

export default {
  props: {
    userInfo: Object,
  },
  data() {
    return {
      localUserInfo: { ...this.userInfo },
    };
  },
  methods: {
    async updateInfo() {
      if (!/^\d{10,11}$/.test(this.localUserInfo.phone)) {
        alert("전화번호 형식이 올바르지 않습니다.");
        return;
      }

      try {
        await updateUserInfo(this.localUserInfo);
        alert("정보가 성공적으로 수정되었습니다!");
        this.$emit("info-updated");
      } catch (error) {
        alert(error.message || "회원정보 수정 중 문제가 발생했습니다.");
      }
    },
  },
  watch: {
    userInfo: {
      handler(newVal) {
        this.localUserInfo = { ...newVal };
      },
      deep: true,
    },
  },
};
</script>