<script setup lang="ts">
import FooterBar from "@/layouts/components/FooterBar.vue";
import NavBar from "@/layouts/components/NavBar.vue";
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
