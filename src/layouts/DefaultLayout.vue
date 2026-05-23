<script setup lang="ts">
import FooterBar from "./components/FooterBar.vue";
import NavBar from "./components/NavBar.vue";
</script>

<template>
  <div
    class="bg-background text-on-surface font-body-md selection:bg-primary-fixed selection:text-on-primary-fixed"
  >
    <NavBar />
    <slot />
    <FooterBar />
  </div>
</template>
