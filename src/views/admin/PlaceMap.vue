<template>
  <div>
    <div id="map" style="width:700px; height:500px;"></div>

    <div v-if="showForm" class="form-popup">
      <h3>장소 추가</h3>
      <input v-model="form.name" placeholder="장소 이름" />
      <button @click="addPlace">저장</button>
      <button @click="cancelForm">취소</button>
    </div>

    <div v-if="selectedPlace" class="info-popup">
      <h3>{{ selectedPlace.name }}</h3>
      <button @click="removePlace(selectedPlace.id)">삭제</button>
      <button @click="closeInfo">닫기</button>
    </div>
  </div>
</template>

<script>
import { getAllPlaces, deletePlace, registerPlace } from '@/api/apiMethod';

export default {
  data() {
    return {
      map: null,
      markers: [],
      places: [],
      selectedPlace: null,
      showForm: false,
      form: { name: '', latitude: 0, longitude: 0 },
    };
  },
  async mounted() {
    await this.initMap();
    await this.loadPlaces();
  },
  methods: {
    initMap() {
      return new Promise((resolve) => {
        window.kakao.maps.load(() => {
          this.map = new window.kakao.maps.Map(document.getElementById('map'), {
            center: new kakao.maps.LatLng(37.5509, 127.0746), // 세종대학교
            level: 2,
          });

          window.kakao.maps.event.addListener(this.map, 'click', (mouseEvent) => {
            const latlng = mouseEvent.latLng;
            this.showForm = true;
            this.selectedPlace = null;
            this.form = {
              name: '',
              latitude: latlng.getLat(),
              longitude: latlng.getLng(),
            };
          });

          resolve();
        });
      });
    },

    async loadPlaces() {
      try {
        this.places = await getAllPlaces();
        this.clearMarkers();

        this.places.forEach((place) => {
          const marker = new window.kakao.maps.Marker({
            map: this.map,
            position: new window.kakao.maps.LatLng(place.latitude, place.longitude),
          });

          marker.setMap(this.map);
          this.markers.push(marker);

          window.kakao.maps.event.addListener(marker, 'click', () => {
            this.selectedPlace = place;
            this.showForm = false;
          });
        });
      } catch (err) {
        alert(err.message);
      }
    },

    clearMarkers() {
      this.markers.forEach((marker) => marker.setMap(null));
      this.markers = [];
    },

    async removePlace(id) {
      if (!confirm('정말 삭제하시겠습니까?')) return;
      try {
        await deletePlace(id);
        this.selectedPlace = null;
        await this.loadPlaces();
      } catch (err) {
        alert(err.message);
      }
    },

    async addPlace() {
      if (!this.form.name.trim()) {
        alert('이름을 입력하세요');
        return;
      }

      try {
        await registerPlace({
          name: this.form.name,
          latitude: this.form.latitude,
          longitude: this.form.longitude,
        });
        this.showForm = false;
        await this.loadPlaces();
      } catch (err) {
        alert(err.message);
      }
    },

    cancelForm() {
      this.showForm = false;
    },

    closeInfo() {
      this.selectedPlace = null;
    },
  },
};
</script>

<style scoped>
#map {
  border: 1px solid #ddd;
  border-radius: 4px;
}

.form-popup, .info-popup {
  position: absolute;
  top: 520px;
  left: 10px;
  background: white;
  border: 1px solid #aaa;
  padding: 1rem;
  border-radius: 4px;
  width: 200px;
  box-shadow: 2px 2px 8px rgba(0,0,0,0.1);
}

.form-popup input {
  width: 100%;
  margin-bottom: 0.5rem;
  padding: 0.25rem;
}

.form-popup button,
.info-popup button {
  margin-right: 0.5rem;
}
</style>
