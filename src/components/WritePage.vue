<template>
    <div class="write-page-container">
    
    
    
        <h1>분실하신 물건을 선택해주세요</h1>
    
    
    
    
    
    
    
        <!-- 분실물 리스트 -->
    
    
    
        <div class="lost-item-list">
    
    
    
            <div v-for="item in lostItems" :key="item.id" @click="selectItem(item)" :class="{ selected: selectedItem && selectedItem.id === item.id }" class="lost-item">
    
    
    
                <img :src="item.image" alt="분실물 이미지" class="item-image" />
    
    
    
                <div class="item-info">
    
    
    
                    <div class="item-name">{{ item.name }}</div>
    
    
    
                    <div class="item-date">{{ formatDate(item.date) }}</div>
    
    
    
                </div>
    
    
    
            </div>
    
    
    
            <button @click="openModal" class="add-item-button">+ 분실물 추가하기</button>
    
    
    
        </div>
    
    
    
    
    
    
    
        <!-- 제목 및 내용 입력 -->
    
    
    
        <input v-model="postTitle" placeholder="제목" class="post-title-input" />
    
    
    
        <textarea v-model="postContent" placeholder="내용을 입력하세요..." rows="10"></textarea>
    
    
    
    
    
    
    
        <!-- 등록 및 취소 버튼 -->
    
    
    
        <div class="buttons">
    
    
    
            <button @click="submitPost">등록</button>
    
    
    
            <button @click="cancelPost">취소</button>
    
    
    
        </div>
    
    
    
    
    
    
    
        <!-- 모달 창 -->
    
    
    
        <CustomModal :isVisible="isModalOpen" @close="closeModal" @confirm="addNewItem">
    
    
    
        </CustomModal>
    
    
    
    </div>
</template>

<script>
import CustomModal from './CustomModal.vue';

export default {
    components: { CustomModal },

    data() {
        return {
            lostItems: [], // 서버에서 가져온 분실물 리스트
            selectedItem: null, // 선택된 분실물
            postTitle: '', // 게시글 제목
            postContent: '', // 게시글 내용
            isModalOpen: false, // 모달 창 열림 여부
            newItem: { image: null, location: '', date: '' }, // 새 분실물 정보
        };
    },

    methods: {
        async fetchLostItems() {
            try {
                const response = await fetch('https://your-server.com/api/lost-items');
                if (!response.ok) throw new Error('데이터를 가져오는 데 실패했습니다.');
                this.lostItems = await response.json();
            } catch (error) {
                console.error(error.message);
                alert('데이터를 불러오는 중 문제가 발생했습니다.');
            }
        },

        selectItem(item) {
            this.selectedItem = item; // 선택된 아이템 저장
        },

        openModal() {
            this.isModalOpen = true; // 모달 열기
        },

        closeModal() {
            this.isModalOpen = false; // 모달 닫기
        },

        handleFileUpload(event) {
            this.localNewItem.image = event.target.files[0]; // 파일 저장
        },

        async addNewItem(newLostItem) {
            if (!newLostItem.location.trim() || !newLostItem.date || !newLostItem.image) {
                alert('모든 필드를 입력해주세요.');
                return;
            }

            const formData = new FormData();
            formData.append('image', newLostItem.image);
            formData.append('location', newLostItem.location);
            formData.append('date', newLostItem.date);

            try {
                const response = await fetch('https://your-server.com/api/lost-items', { method: 'POST', body: formData });
                if (!response.ok) throw new Error('분실물 추가에 실패했습니다.');

                const addedLostItem = await response.json();
                this.lostItems.push(addedLostItem); // 리스트에 새 항목 추가
                this.closeModal(); // 모달 닫기
            } catch (error) {
                console.error(error.message);
                alert('분실물 추가 중 문제가 발생했습니다.');
            }
        },

        async submitPost() {
            if (!this.selectedItem || !this.postTitle || !this.postContent.trim()) {
                alert('모든 필드를 입력해주세요.');
                return;
            }

            try {
                const response = await fetch('https://your-server.com/api/posts', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title: this.postTitle, content: this.postContent, lostItemId: this.selectedItem.id }),
                });

                if (!response.ok) throw new Error('게시글 작성에 실패했습니다.');

                alert('게시글이 성공적으로 작성되었습니다!');
                this.$router.push('/lost-items'); // 리스트 페이지로 이동
            } catch (error) {
                console.error(error.message);
                alert('게시글 작성 중 문제가 발생했습니다.');
            }
        },

        cancelPost() {
            this.$router.push('/lost-items'); // 취소 시 리스트 페이지로 이동
        },

    },

    mounted() {
        this.fetchLostItems(); // 데이터 로드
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
    width: 100%;
    margin-bottom: 20px;
    padding: 10px;
    border-radius: 4px;
    border: 1px solid #ddd;
}

.buttons button {
    margin-right: 10px;
    padding: 10px 20px;
}
</style>
