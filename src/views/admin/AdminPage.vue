<template>
  <div class="mypage-container">
    <header class="mypage-header">
      <h1>관리자 페이지</h1>
    </header>

    <div class="mypage-content">
      <aside class="sidebar">
        <ul>
          <li @click="selectMenu('edit-info')" :class="{ active: selectedMenu === 'edit-info' }">개인정보 수정</li>
          <li @click="selectMenu('user-list')" :class="{ active: selectedMenu === 'user-list' }">회원 관리</li>
          <li @click="selectMenu('faq-manager')" :class="{ active: selectedMenu === 'faq-manager' }">FAQ 관리</li>
          <li @click="selectMenu('place-map')" :class="{ active: selectedMenu === 'place-map' }">장소 관리</li>
        </ul>
      </aside>

      <EditInfo v-if="selectedMenu === 'edit-info'" />
      <UserList v-if="selectedMenu === 'user-list'" />
      <FaqManager v-if="selectedMenu === 'faq-manager'" />
      <PlaceMap v-if="selectedMenu === 'place-map'" />
    </div>
  </div>
</template>

<script>
import { defineAsyncComponent } from "vue";

export default {
  components: {
    EditInfo: defineAsyncComponent(() => import("@/views/admin/EditInfo.vue")),
    UserList: defineAsyncComponent(() => import("@/views/admin/UserList.vue")),
    FaqManager: defineAsyncComponent(() => import("@/views/admin/FaqManager.vue")),
    PlaceMap: defineAsyncComponent(() => import("@/views/admin/PlaceMap.vue")),
  },
  data() {
    return {
      selectedMenu: "edit-info",
    };
  },
  methods: {
    selectMenu(menu) {
      this.selectedMenu = menu;
    },
  },
};
</script>

<style scoped>
/* 기존 스타일 그대로 유지 */
.mypage-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}
.mypage-header {
  width: 100%;
  background-color: #a1203c;
  color: white;
  text-align: left;
  padding: 2px;
  border-radius: 5px;
  padding-left: 30px;
}
.mypage-header h1 {
  font-size: 24px;
}
.mypage-content {
  display: flex;
  width: 100%;
  max-width: 1200px;
}
.sidebar {
  width: 200px;
}
.sidebar ul {
  list-style-type: none;
  padding-left: 0;
}
.sidebar li {
  padding: 10px;
  cursor: pointer;
}
.sidebar li.active {
  background-color: #f8f9fa;
}
</style>