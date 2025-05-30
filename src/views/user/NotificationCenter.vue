<template>
  <div class="notification-center" @click.stop>
    <div class="notification-filter">
      <button 
        v-for="btn in filterButtons" 
        :key="btn.type"
        :class="{ active: selectedFilter === btn.type }"
        @click="changeFilter(btn.type)"
      >
        {{ btn.label }}
      </button>
    </div>
    <div class="notification-list">
      <div 
        v-for="notification in validNotifications"
        :key="notification.id"
        class="notification-item"
        :class="notification.type"
        @click="handleNotificationClick(notification)"
      >
        <div class="notification-icon">
          <span v-if="notification.type === 'matching'">🤖</span>
          <span v-else-if="notification.type === 'keyword'">🔎</span>
          <span v-else>🔔</span>
        </div>
        <div class="notification-content">
          <h4>
            {{ notification.message }}
          </h4>
          <a :href="notification.link" target="_blank" @click.stop>
              {{ notification.title }}
            </a>
          
        </div>
        <span v-if="!notification.isread" class="unread-dot"></span>
      </div>
      <div v-if="validNotifications.length === 0" class="notification-empty">
        알림이 없습니다.
      </div>
    </div>
    <button class="close-btn" @click="$emit('close')">닫기</button>
  </div>
</template>

<script>
import { mapState } from 'vuex';

export default {
  name: 'NotificationCenter',
  data() {
    return {
      selectedFilter: 'matching',
      filterButtons: [
        { type: 'matching', label: 'AI 매칭' },
        { type: 'keyword', label: '키워드' }
      ]
    };
  },
  computed: {
    ...mapState('notifications', ['notifications']),
    validNotifications() {
      if (!Array.isArray(this.notifications)) return [];
      return this.notifications.filter(n => 
        n && (n.title || n.message || n.timestamp)
      );
    }
  },
  methods: {
    formatDate(timestamp) {
      if (!timestamp) return '';
      const date = new Date(timestamp);
      return isNaN(date.getTime()) ? '' : date.toLocaleString();
    },
     handleNotificationClick(notification) {
    if (notification.link) {
      window.open(notification.link, '_blank');
    }
    // 읽음 처리 후 현재 필터로 알림 목록 새로고침
    this.$store.dispatch('notifications/markRead', {
      id: notification.id,
      type: this.selectedFilter
    });
    this.$emit('isread', notification.id);
  },
    changeFilter(type) {
      this.selectedFilter = type;
      this.$store.dispatch('notifications/fetchNotifications', type);
    },
    
  },
  created() {
    this.$store.dispatch('notifications/fetchNotifications', this.selectedFilter);
  }
};
</script>
<style scoped>
.notification-content a {
  color: #007bff;
  text-decoration: none;
}
.notification-content a:hover {
  text-decoration: underline;
}
.notification-center {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.18);
  padding: 0;
  min-width: 350px;
  max-width: 400px;
  position: relative;
  z-index: 1001;
}
.notification-filter {
  display: flex;
  gap: 8px;
  padding: 12px;
  border-bottom: 1px solid #eee;
}
.notification-filter button {
  padding: 8px 16px;
  border-radius: 20px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
}
.notification-filter button.active {
  background: #007bff;
  color: white;
  border-color: #007bff;
}
.notification-list {
  max-height: 400px;
  overflow-y: auto;
  padding: 0 8px;
}
.notification-item {
  display: flex;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid #eee;
  cursor: pointer;
  align-items: center;
  position: relative;
  transition: background 0.2s;
}
.notification-item:hover {
  background: #f8f9fa;
}
.notification-icon {
  font-size: 24px;
}
.notification-content {
  flex: 1;
}
.notification-content h4 {
  margin: 0 0 8px;
  font-size: 14px;
}
.notification-content p {
  margin: 0 0 4px;
  font-size: 13px;
  color: #666;
}
.notification-content time {
  font-size: 12px;
  color: #999;
}
.AI_MATCH {
  border-left: 4px solid #4CAF50;
}
.keyword {
  border-left: 4px solid #2196F3;
}
.unread-dot {
  width: 10px;
  height: 10px;
  background: #ff3b30;
  border-radius: 50%;
  display: inline-block;
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
}
.notification-empty {
  padding: 32px 0;
  text-align: center;
  color: #aaa;
  font-size: 15px;
}
.close-btn {
  display: block;
  margin: 12px auto 10px;
  background: #eee;
  border: none;
  border-radius: 8px;
  padding: 6px 18px;
  cursor: pointer;
  font-size: 14px;
}
</style>
