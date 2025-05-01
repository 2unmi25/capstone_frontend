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
      async fetchNotifications({ commit }) {
        // 실제 API 주소로 교체하세요!
        const res = await fetch('http://localhost:8081/api/notifications', {
          credentials: 'include'
        });
        if (res.ok) {
          const data = await res.json();
          commit('SET_NOTIFICATIONS', data);
        }
      },
      async markRead({ commit }, id) {
        // 필요시 백엔드에 읽음 처리 API 호출
        commit('MARK_READ', id);
      },
      async addNotification({ commit }, notification) {
        commit('ADD_NOTIFICATION', notification);
      }
    },
    getters: {
      unreadCount: state => state.notifications.filter(n => !n.read).length,
      filteredNotifications: state => state.notifications
    }
  };
  