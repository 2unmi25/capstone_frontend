export default {
  namespaced: true,
  state: () => ({
    notifications: [],
    hasNotifications: false, // 알림 유무 상태 (camelCase로)
  }),
  mutations: {
    SET_NOTIFICATIONS(state, notifications) {
      state.notifications = notifications;
    },
    ADD_NOTIFICATION(state, notification) {
      state.notifications.unshift(notification);
    },
    SET_HAS_NOTIFICATIONS(state, value) {
      state.hasNotifications = value;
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

        // 알림 유무 상태도 갱신
        const hasUnread = transformed.some(n => !n.isread);
        commit('SET_HAS_NOTIFICATIONS', hasUnread);
      } catch (error) {
        console.error('알림 불러오기 실패:', error);
        commit('SET_NOTIFICATIONS', []);
        commit('SET_HAS_NOTIFICATIONS', false);
      }
    },
    async markRead({ dispatch }, { id, type }) {
      // 읽음 처리 API 호출
      await fetch(`http://localhost:8081/api/notify/${id}/read`, {
        method: 'PATCH',
        credentials: 'include'
      });
      // 읽음 처리 후, 알림 목록 다시 불러오기
      await dispatch('fetchNotifications', type);
    },
    async fetchHasNotifications({ commit }) {
      // /api/notify/has-notifications 호출
      try {
        const res = await fetch('http://localhost:8081/api/notify/has-notifications', {
          credentials: 'include'
        });
        if (!res.ok) throw new Error('알림 유무 API 실패');
        const value = await res.json(); // true 또는 false만 반환됨
        commit('SET_HAS_NOTIFICATIONS', !!value);
      } catch (error) {
        console.error('알림 유무 확인 실패:', error);
        commit('SET_HAS_NOTIFICATIONS', false);
      }
    }
  },
  getters: {
    unreadCount: state => state.notifications.filter(n => !n.isread).length,
    hasNotifications: state => state.hasNotifications
  }
};
