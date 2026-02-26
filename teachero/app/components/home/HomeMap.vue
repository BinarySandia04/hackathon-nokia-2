<style scoped>
/* Mapbox Draw toolbar styling */
:deep(.mapboxgl-ctrl-group) {
  background-color: rgba(27, 23, 24, 0.9);
  border-radius: 0.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

:deep(.mapbox-gl-draw_ctrl-draw-btn) {
  filter: invert(1);
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal {
  background: black;
  padding: 24px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 280px;
}
.modal h3 { margin: 0; }
.modal input {
  padding: 8px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
.modal-buttons {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}
.modal-buttons button {
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}
.modal-buttons button:first-child { background: #3b82f6; color: white; }
.modal-buttons button:last-child { background: #333; }

</style>

<template>
  <UCard class="shrink-0" :ui="{ body: '!px-0 !pt-0 !pb-3' }">
  
    <MapboxMap
      ref="mapContainer"
      map-id="map-1"
      style="height: 100vh;"
      :options="{
        style: 'mapbox://styles/mapbox/dark-v11',
        center: [2.1495, 41.3729],
        zoom: 15
      }"
      @load="onMapCreated">
      <MapboxLayer
        :layer="{
          id: '3d-buildings',
          source: 'composite',
          'source-layer': 'building',
          filter: ['==', 'extrude', 'true'],
          type: 'fill-extrusion',
          minzoom: 15,
          paint: {
            'fill-extrusion-color': '#aaa',
            'fill-extrusion-height': ['get', 'height'],
            'fill-extrusion-base': ['get', 'min_height'],
            'fill-extrusion-opacity': 0.6
          }
        }"
      />
    </MapboxMap>

    <div v-if="showModal" class="modal-overlay">
      <div class="modal">
        <h3>Name this zone</h3>
        <input
          v-model="zoneName"
          type="text"
          placeholder="Enter zone name..."
          @keyup.enter="confirmZone"
          ref="nameInput"
        />
        <div class="modal-buttons">
          <button @click="confirmZone">Confirm</button>
          <button @click="cancelZone">Cancel</button>
        </div>
      </div>
    </div>
  </UCard>
</template>

<script setup>
import MapboxDraw from '@mapbox/mapbox-gl-draw';
import '@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css';

const config = useRuntimeConfig();
const apiUrl = config.public.apiUrl;

import { ref, nextTick } from 'vue'


const showModal = ref(false)
const zoneName = ref('')
const nameInput = ref(null)
let pendingFeature = null
let draw = null
let map = null;

const zones = ref([]) // { id, name, feature }


async function onMapCreated(mapInstance) {
  map = mapInstance;
  // Init Mapbox Draw
  draw = new MapboxDraw({
    displayControlsDefault: true,
    controls: { polygon: true, trash: true }
  })
  map.addControl(draw)

  // When a polygon is finished
  map.on('draw.create', (e) => {
    pendingFeature = e.features[0]
    showModal.value = true
    nextTick(() => nameInput.value?.focus())
  })

  // Clean up label when a zone is deleted
  map.on('draw.delete', (e) => {
    e.features.forEach((f) => {
      removeZoneLabel(map, f.id)
      handleZoneDeletion(f.id);
      zones.value = zones.value.filter((z) => z.id !== f.id)
    })
  })


  await loadZonesFromBackend();
}

function confirmZone() {
  if (!zoneName.value.trim() || !pendingFeature) return

  console.log("Layer idk")

  console.log("Layer idk")
  const feature = pendingFeature
  const name = zoneName.value.trim()
  const id = feature.id

  // Calculate polygon centroid for label placement
  const centroid = getPolygonCentroid(feature.geometry.coordinates[0])

  // Add a GeoJSON source + symbol layer for the label
  map.addSource(`zone-label-${id}`, {
    type: 'geojson',
    data: {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: centroid },
      properties: { name }
    }
  })

  map.addLayer({
    id: `zone-label-${id}`,
    type: 'symbol',
    source: `zone-label-${id}`,
    layout: {
      'text-field': ['get', 'name'],
      'text-size': 16,
      'text-anchor': 'center',
      'text-offset': [0, 0]
    },
    paint: {
      'text-color': '#ccc',
      'text-halo-color': '#000',
      'text-halo-width': 1
    }
  })


  zones.value.push({ id, name, feature });

  handleZoneCreated(id, name, feature);

  // Reset
  showModal.value = false
  zoneName.value = ''
  pendingFeature = null
}

async function handleZoneCreated(id, name, feature){
  console.log(id);
  console.log(name);
  console.log(feature);
  let coordinates = feature.geometry.coordinates[0];
  try {
    let response = await fetch(`${apiUrl}/api/register_zone`, {
      method: 'POST',
      body: JSON.stringify({
        id: id,
        name,
        coordinates,
        org: selectedOrganization.value?.label
      }),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    console.log(response);
  } catch (err) {
    console.error(err);
  }
}

async function handleZoneDeletion(id){
  try {
    let response = await fetch(`${apiUrl}/api/delete_zone`, {
      method: 'POST',
      body: JSON.stringify({ id }),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    console.log(response);
  } catch (err) {
    console.error(err);
  }
}

function cancelZone() {
  // Remove the drawn polygon if user cancels
  if (pendingFeature && draw) {
    draw.delete(pendingFeature.id)
  }
  showModal.value = false
  zoneName.value = ''
  pendingFeature = null
}

function removeZoneLabel(map, id) {
  if (map.getLayer(`zone-label-${id}`)) map.removeLayer(`zone-label-${id}`)
  if (map.getSource(`zone-label-${id}`)) map.removeSource(`zone-label-${id}`)
}

// Simple centroid: average of all polygon vertices
function getPolygonCentroid(coords) {
  const lng = coords.reduce((sum, c) => sum + c[0], 0) / coords.length
  const lat = coords.reduce((sum, c) => sum + c[1], 0) / coords.length
  return [lng, lat]
}

// Loads zones from backend!!!
async function loadZonesFromBackend() {
  if (!map || !draw) return

  try {
    const response = await fetch(`${apiUrl}/api/get_zones?org=${selectedOrganization.value?.label}`);
    const data = await response.json();

    console.log(data);
    // Expected format: [{ id, name, coordinates: [[lng, lat], ...] }, ...]
    data.forEach((zone) => {
      // Add polygon to Mapbox Draw
      console.log(zone);
      let id = zone.id;
      let coordinates = zone.polygon.coordinates;
      let name = zone.name;

      console.log(id);
      console.log(coordinates);
      console.log(name);

      const feature = {
        id: id,
        type: 'Feature',
        geometry: {
          type: 'Polygon',
          coordinates: [coordinates[0]]
        },
        properties: { name }
      }

      draw.add(feature)

      // Add label
      const centroid = getPolygonCentroid(coordinates[0])
      map.addSource(`zone-label-${id}`, {
        type: 'geojson',
        data: {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: centroid },
          properties: { name: name }
        }
      })

      map.addLayer({
        id: `zone-label-${id}`,
        type: 'symbol',
        source: `zone-label-${id}`,
        layout: {
          'text-field': ['get', 'name'],
          'text-size': 16,
          'text-anchor': 'center'
        },
        paint: {
          'text-color': '#ccc',
          'text-halo-color': '#000',
          'text-halo-width': 2
        }
      })

      // Track it locally
      zones.value.push({ id, name, feature })
    })
  } catch (err) {
    console.error('Failed to load zones:', err)
  }
}
</script>

