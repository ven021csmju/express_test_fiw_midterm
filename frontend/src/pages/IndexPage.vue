<template>
  <q-page padding>
    <div class="text-h5">Backend API Demo</div>

    <div v-if="loading">Loading...</div>
    <div v-else>
      <p>Git: {{ data.git }}</p>
      <p>Docker: {{ data.docker }}</p>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const data = ref({});
const loading = ref(true);

const fetchData = async () => {
  const res = await axios.get(
    import.meta.env.VITE_API_URL + '/api/demo'
  );
  data.value = res.data;
  loading.value = false;
};

onMounted(fetchData);
</script>