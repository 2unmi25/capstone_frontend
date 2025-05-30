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
          isread: item.isread
        }));
        
        commit('SET_NOTIFICATIONS', transformed);
      } catch (error) {
        console.error('알림 불러오기 실패:', error);
        commit('SET_NOTIFICATIONS', []);
      }
    },
    async markRead({ dispatch }, { id, type }) {
    // 읽음 처리 API 호출
    await fetch(`http://localhost:8081/api/notify/${id}/read`, {
      method: 'PATCH',
      credentials: 'include'
    });
    // 읽음 처리 후, 알림 목록 다시 불러오기 (선택)
    await dispatch('fetchNotifications', type);
  }
  },
  getters: {
     unreadCount: state => state.notifications.filter(n => !n.isread).length
  }
};
