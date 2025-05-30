export default {
  namespaced: true,
  state: () => ({
    notifications: []
  }),
  mutations: {
    SET_NOTIFICATIONS(state, notifications) {
      state.notifications = notifications;
    },
    ADD_NOTIFICATION(state, notification) {
      state.notifications.unshift(notification);
    },
    MARK_READ(state, id) {
      const noti = state.notifications.find(n => n.id === id);
      if (noti) noti.read = true;
    }
  },
  actions: {
    async fetchNotifications({ commit }, type) {
      try {
        const url = `http://localhost:8081/api/notify/${type.toLowerCase()}`;
        const res = await fetch(url, { credentials: 'include' });
        if (!res.ok) throw new Error('API 요청 실패');
        
        const data = await res.json();
        const transformed = data.content.map(item => ({
          id: item.id,
          title: item.name,
          message: item.content,
          type: item.type.toLowerCase(),
          link: item.url,
          timestamp: item.createdAt,
          read: false
        }));
        
        commit('SET_NOTIFICATIONS', transformed);
      } catch (error) {
        console.error('알림 불러오기 실패:', error);
        commit('SET_NOTIFICATIONS', []);
      }
    },
    async markRead({ commit }, id) {
      commit('MARK_READ', id);
    }
  },
  getters: {
    unreadCount: state => state.notifications.filter(n => !n.read).length
  }
};
