<template>
  <v-app>
    <router-view />
  </v-app>
</template>

<script setup lang="ts">
// App component
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

* {
  font-family: 'Inter', Tahoma, sans-serif;
}

.v-application {
  font-family: 'Inter', Tahoma, sans-serif !important;
}

.v-application .v-main {
  background-color: #fffef2 !important;
}

.v-application .v-navigation-drawer {
  background-color: #ffcf33 !important;
}

.v-application .v-navigation-drawer .v-list-item {
  color: #000000 !important;
}

.v-application .v-navigation-drawer .v-list-item--active {
  background-color: rgba(0, 0, 0, 0.1) !important;
}

.v-application .v-btn--variant-elevated {
  background-color: #ffcf33 !important;
  color: #000000 !important;
}

.v-application .v-card {
  background-color: #ffffff !important;
  border-radius: 12px !important;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1) !important;
}

.v-application .v-container {
  max-width: 1200px !important;
  padding: 24px !important;
}

@media (max-width: 768px) {
  .v-application .v-container {
    padding: 16px !important;
  }
}
</style>
