<template>
  <div class="info-wrapper">
    <div class="info-container">
      <h2 class="title">습득 장소 및 시간</h2>

      <div class="form-fields">
        <div class="form-group">
          <label>습득 장소</label>
          <div id="map" class="map"></div>
        </div>

        <div class="form-group">
          <label>습득 시간</label>
          <input type="datetime-local" v-model="datetime" />
        </div>
      </div>

      <div class="button-group">
        <button class="nav-button" @click="$router.push('/kiosk/InfoPut')">이전</button>
        <button class="btn-confirm" @click="goToNext">다음</button>
      </div>
    </div>
  </div>
</template>

<script>
import { addFoundItem } from "@/api/apiMethod";

export default {
  name: 'LocationPut',
  data() {
    return {
      latitude: null,
      longitude: null,
      datetime: this.getCurrentDatetime()
    };
  },
  mounted() {
    this.loadKakaoMap();
  },
  methods: {
    getCurrentDatetime() {
        const now = new Date();
        const offset = now.getTimezoneOffset() * 60000;
        const localISOTime = new Date(now - offset).toISOString();
        return localISOTime.slice(0, 16);
      },
    loadKakaoMap() {
      const script = document.createElement('script');
      script.onload = () => {
        window.kakao.maps.load(() => {
          const container = document.getElementById('map');
          const options = {
            center: new kakao.maps.LatLng(37.5506, 127.0743),
            level: 2
          };
          const map = new kakao.maps.Map(container, options);

          const marker = new kakao.maps.Marker();
          kakao.maps.event.addListener(map, 'click', (mouseEvent) => {
            const latlng = mouseEvent.latLng;
            this.latitude = latlng.getLat();
            this.longitude = latlng.getLng();
            marker.setMap(map);
            marker.setPosition(latlng);
          });
        });
      };
      script.src = "//dapi.kakao.com/v2/maps/sdk.js?appkey=f03d4dc640efd3c4a33e619107faa935&autoload=false";
      document.head.appendChild(script);
    },
    async goToNext() {
      if (!this.latitude || !this.longitude) {
        alert("위치를 선택해주세요.");
        return;
      }

      const { name, description } = this.$route.query;

      const payload = {
        name: name || "없음",
        latitude: this.latitude,
        longitude: this.longitude,
        time: this.datetime,
        description: description || "없음",
        categoryId: 1,
        placeIds: [1, 2]
      };

      try {
        await addFoundItem(payload);
        this.$router.push('/kiosk/success');
      } catch (error) {
        console.error(error);
        alert("등록 중 오류가 발생했습니다.");
      }
    }
  }
};
</script>

<style scoped>
.info-wrapper {
   background-color: #f0f4f8;
   padding: 50px;
   border-radius: 20px;
   max-width: 700px;
   margin: 30px auto;
   position: relative;
 }

.title {
  font-size: 2em;
  margin-top: 8px;
  margin-bottom: 40px;
  font-weight: bold;
  text-align: center;
}

.form-group label {
  display: block;
  margin-bottom: 12px;
  font-size: 18px;
  font-weight: 450;
}

.map {
  width: 100%;
  height: 380px;
  border: 1px solid #ccc;
  border-radius: 10px;
  margin-bottom: 24px;
}

.button-group {
  display: flex;
  justify-content: space-between;
  margin-top: 50px;
}

.nav-button,
.btn-confirm {
  padding: 10px 24px;
  font-size: 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.nav-button {
  background-color: #d3d3d3;
  color: #333;
}

.btn-confirm {
  background-color: #a1203c;
  color: white;
}

.nav-button:hover,
.btn-confirm:hover {
  opacity: 0.85;
}

input[type="datetime-local"] {
  width: 50%;
  padding: 16px;
  font-size: 1.3em;
  border: 1.2px solid #ccc;
  border-radius: 10px;
  background: #ffffff;
  box-sizing: border-box;
}
</style>
