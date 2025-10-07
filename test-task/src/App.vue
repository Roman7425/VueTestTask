<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <nav style="padding:8px">
    <RouterLink to="/accounts">Учётные записи</RouterLink>
  </nav>
  <RouterView />
</template>

<style scoped></style>
