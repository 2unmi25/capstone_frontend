<template>
    <div class="write-page-container">
        <h1>게시글 작성</h1>
        <textarea v-model="postContent" placeholder="내용을 입력하세요..." rows="10"></textarea>
        <div class="buttons">
            <button @click="submitPost">작성 완료</button>
            <button @click="cancelPost">취소</button>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            postContent: '', // 게시글 내용
        };
    },
    methods: {
        submitPost() {
            if (!this.postContent.trim()) {
                alert('내용을 입력하세요.');
                return;
            }
            console.log('작성된 게시글:', this.postContent);

            // 서버로 데이터 전송 로직 추가 가능
            /*
            axios.post('/api/posts', { content: this.postContent })
                .then(response => console.log('게시 성공:', response))
                .catch(error => console.error('게시 실패:', error));
            */

            this.$router.push('/'); // 작성 완료 후 메인 페이지로 이동
        },
        cancelPost() {
            this.$router.push('/'); // 취소 시 메인 페이지로 이동
        },
    },
};
</script>

<style scoped>
.write-page-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
}

textarea {
    width: 100%;
    padding: 10px;
    border-radius: 4px;
    border: 1px solid #ddd;
}

.buttons {
    margin-top: 20px;
}

.buttons button {
    margin-right: 10px;
}
</style>
