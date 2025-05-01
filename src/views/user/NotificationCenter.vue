<!-- src/components/NotificationCenter.vue -->
<template>
  <div class="notification-wrapper">
    <div class="notification-filter">
      <button 
        v-for="btn in filterButtons" 
        :key="btn.type"
        :class="{ active: selectedFilter === btn.type }"
        @click="selectedFilter = btn.type"
      >
        {{ btn.label }}
      </button>
    </div>

    <div class="notification-list">
      <div 
        v-for="notification in filteredNotifications"
        :key="notification.id"
        class="notification-item"
        :class="notification.type"
        @click="handleNotificationClick(notification)"
      >
        <div class="notification-icon">
          <span v-if="notification.type === 'AI_MATCH'">🤖</span>
          <span v-else>🔔</span>
        </div>
        <div class="notification-content">
          <h4>{{ notification.title }}</h4>
          <p>{{ notification.message }}</p>
          <time>{{ formatDate(notification.timestamp) }}</time>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ['notifications'],
  data() {
    return {
      selectedFilter: 'ALL',
      filterButtons: [
        { type: 'ALL', label: '전체' },
        { type: 'AI_MATCH', label: 'AI 매칭' },
        { type: 'KEYWORD', label: '키워드' }
      ]
    }
  },
  computed: {
    filteredNotifications() {
      if (this.selectedFilter === 'ALL') return this.notifications
      return this.notifications.filter(n => n.type === this.selectedFilter)
    }
  },
  methods: {
    formatDate(timestamp) {
  return new Date(timestamp).toLocaleString();
},
    handleNotificationClick(notification) {
      if (notification.link) {
        this.$router.push(notification.link)
      }
      this.$emit('read', notification.id)
    }
  }
}
</script>

<style scoped>
.notification-wrapper {
  width: 400px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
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
  max-height: 500px;
  overflow-y: auto;
}

.notification-item {
  display: flex;
  gap: 16px;
  padding: 16px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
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

.KEYWORD {
  border-left: 4px solid #2196F3;
}
</style>
