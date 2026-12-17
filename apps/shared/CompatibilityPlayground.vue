<script setup lang="ts">
  import { ref } from 'vue'

  const count = ref(0)
</script>

<template>
  <v-app>
    <v-main>
      <v-container>
        <h1>Vuetify playground</h1>

        <v-btn class="mt-4" @click="count++">
          Count: {{ count }}
        </v-btn>
      </v-container>
    </v-main>
  </v-app>
</template>
