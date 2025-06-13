<template>
  <div class="write-page-container">
    <h1>분실하신 물건을 선택해주세요</h1>

    <!-- 분실물 리스트 -->

    <div class="lost-item-list">
      <div
        v-for="item in lostItems"
        :key="item.id"
        @click="selectItem(item)"
        :class="{ selected: selectedItem && selectedItem.id === item.id }"
        class="lost-item"
      >
        <img :src="item.imageUrl" alt="분실물 이미지" class="item-image" />

        <div class="item-info">
          <div class="item-name">{{ item.name }}</div>

          <div class="item-date">{{ formatDate(item.time) }}</div>
        </div>
      </div>

      <button @click="openModal" class="add-item-button">
        + 분실물 추가하기
      </button>
    </div>

    <!-- 제목 및 내용 입력 -->

    <input v-model="postTitle" placeholder="제목" class="post-title-input" />

    <textarea
      v-model="postContent"
      placeholder="내용을 입력하세요..."
      rows="10"
    ></textarea>

    <!-- 등록 및 취소 버튼 -->

    <div class="buttons">
      <button @click="cancelPost">취소</button>
      <button @click="submitPost">등록</button>
    </div>

    <!-- 모달 창 -->

    <CustomModal
      :isVisible="isModalOpen"
      @close="closeModal"
      @confirm="addNewItem"
    >
    </CustomModal>
  </div>
</template>

<script>
import CustomModal from "./CustomModal.vue";
import { fetchMyLostItems, addLostItem, createLostPost } from "@/api/apiMethod";
import { formatDate } from "@/utils/utils"; // 날짜 포맷팅 유틸이 있다면

export default {
  components: { CustomModal },
  data() {
    return {
      lostItems: [],
      selectedItem: null,
      postTitle: "",
      postContent: "",
      isModalOpen: false,
      newItem: { image: null, location: "", date: "" },
      page: 0,
      size: 20, // 한 페이지에 불러올 아이템 수
    hasMore: true, // 더 불러올 데이터가 있는지 여부
    isLoading: false,
    };
  },
  methods: {
    handleScroll() {
    const scrollPosition = window.innerHeight + window.scrollY;
    const bottomPosition = document.documentElement.offsetHeight - 100; // 100px 여유
    if (scrollPosition >= bottomPosition) {
      this.fetchMyLostItems();
    }
  },
      async fetchMyLostItems() {
    if (this.isLoading || !this.hasMore) return;
    this.isLoading = true;
    try {
      const rawItems = await fetchMyLostItems(this.page, this.size);
      const items = Array.isArray(rawItems.content) ? rawItems.content : [];
      if (items.length < this.size) {
        this.hasMore = false;
      }
      this.lostItems = [...this.lostItems, ...items];
      this.page += 1;
    } catch (error) {
      alert("데이터를 불러오는 중 문제가 발생했습니다.");
    } finally {
      this.isLoading = false;
    }
  },


    selectItem(item) {
      this.selectedItem = item;
    },
    openModal() {
      this.isModalOpen = true;
    },
    closeModal() {
      this.isModalOpen = false;
    },
    handleFileUpload(event) {
      this.newItem.image = event.target.files[0];
    },
    async addNewItem(newLostItem) {
      if (
        !newLostItem.location.trim() ||
        !newLostItem.date ||
        !newLostItem.image
      ) {
        alert("모든 필드를 입력해주세요.");
        return;
      }
      try {
        const addedLostItem = await addLostItem(newLostItem);
        this.lostItems.push(addedLostItem);
        this.closeModal();
      } catch (error) {
        console.error(error.message);
        alert("분실물 추가 중 문제가 발생했습니다.");
      }
    },
    async submitPost() {
      if (!this.selectedItem || !this.postTitle.trim() || !this.postContent.trim()) {
        alert("모든 필드를 입력해주세요.");
        return;
      }
      const postData = {
        title: this.postTitle,
        content: this.postContent,
        itemId: this.selectedItem.id,
      };
      try {
        await createLostPost(postData);
        alert("게시글이 성공적으로 작성되었습니다!");
        this.$router.push("/lost-items");
      } catch (error) {
        console.error(error.message);
        alert("게시글 작성 중 문제가 발생했습니다.");
      }
    },
    cancelPost() {
      this.$router.push("/lost-items");
    },
    formatDate, // 유틸 함수 등록
  },
  mounted() {
    this.fetchMyLostItems();
     window.addEventListener('scroll', this.handleScroll);
  },

};
</script>


<style scoped>
/* 스타일은 사진의 레이아웃을 참고하여 작성 */

.write-page-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.lost-item-list {
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 20px;
}

.lost-item {
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 10px;
  border-bottom: 1px solid #ddd;
}

.lost-item.selected {
  background-color: #f0f0f0;
}

.item-image {
  width: 50px;
  height: 50px;
  margin-right: 10px;
}

.item-info {
  display: flex;
  flex-direction: column;
}

.add-item-button {
  background-color: #b22222;
  color: white;
  padding: 10px;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 10px;
}

.post-title-input,
textarea {
  width: 97%;
  margin-bottom: 20px;
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.buttons {
  display: flex;
  justify-content: flex-end; /* 버튼들을 오른쪽으로 정렬 */
  gap: 8px; /* 버튼 간격 추가 */
}

.buttons button {
  padding: 5px 20px;
}
</style>
