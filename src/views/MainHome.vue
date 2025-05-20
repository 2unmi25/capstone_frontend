<template>
  <div class="main-home">
    <!-- 지도 영역 -->
    <div class="map-section" ref="mapContainer">
      <template v-if="!mapLoaded">
        <p>지도를 불러오는 중...</p>
      </template>
    </div>

    <!-- 슬라이더 영역 -->
    <div class="slider-section">
      <h3>현재 보관중인 습득물 현황</h3>
      <div class="slider">
        <button class="arrow left">&lt;</button>
        <div class="items">
          <img src="" alt="Item 1" />
          <img src="" alt="Item 2" />
          <img src="" alt="Item 3" />
        </div>
        <button class="arrow right">&gt;</button>
      </div>
    </div>
  </div>
</template>

/* global kakao */
<script>
export default {
  name: 'MainHome',
  data() {
    return {
      mapLoaded: false,
    };
  },
  mounted() {
    if (typeof kakao === 'undefined') {
      const script = document.createElement('script');
      script.onload = () => {
        window.kakao.maps.load(() => this.initMap());
      };
      script.src =
        '//dapi.kakao.com/v2/maps/sdk.js?appkey=f03d4dc640efd3c4a33e619107faa935&autoload=false';
      document.head.appendChild(script);
    } else {
      window.kakao.maps.load(() => this.initMap());
    }
  },
  methods: {
    initMap() {
      const container = this.$refs.mapContainer;
      const options = {
        center: new kakao.maps.LatLng(37.5509, 127.0746), // 세종대학교
        level: 2,
      };
      new kakao.maps.Map(container, options);
      this.mapLoaded = true;
    },
  },
};
</script>

<style scoped>
.main-home {
  text-align: center;
}

.map-section {
  background-color: #e0e0e0;
  height: 400px;
  width: 80%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  position: relative;
}

.slider-section {
  margin-top: 20px;
}

.slider-section h3 {
  color: #b22222;
}

.slider {
  display: flex;
  align-items: center;
}

.items {
  display: flex;
  gap: 10px;
}

.arrow {
  background-color: transparent;
  border: none;
  font-size: 24px;
}
</style>