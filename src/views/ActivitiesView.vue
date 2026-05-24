<script setup lang="ts">
import ActivitiesCta from "@/components/activities/ActivitiesCta.vue";
import ActivitiesFeaturedGrid from "@/components/activities/ActivitiesFeaturedGrid.vue";
import ActivitiesHero from "@/components/activities/ActivitiesHero.vue";
import ActivitiesSchedule from "@/components/activities/ActivitiesSchedule.vue";
import MainLayout from "@/layouts/MainLayout.vue";
</script>

<template>
  <MainLayout>
    <main
      class="mx-auto max-w-container-max px-margin-mobile py-xl md:px-margin-desktop"
    >
      <ActivitiesHero />
      <ActivitiesFeaturedGrid />
      <ActivitiesSchedule />
      <ActivitiesCta />
    </main>
  </MainLayout>
</template>
