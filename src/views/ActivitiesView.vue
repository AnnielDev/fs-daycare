<script setup lang="ts">
import ActivitiesCta from "../components/activities/ActivitiesCta.vue";
import ActivitiesFeaturedGrid from "../components/activities/ActivitiesFeaturedGrid.vue";
import ActivitiesHero from "../components/activities/ActivitiesHero.vue";
import ActivitiesSchedule from "../components/activities/ActivitiesSchedule.vue";
import DefaultLayout from "../layouts/DefaultLayout.vue";
</script>

<template>
  <DefaultLayout>
    <main
      class="mx-auto max-w-container-max px-margin-mobile py-xl md:px-margin-desktop"
    >
      <ActivitiesHero />
      <ActivitiesFeaturedGrid />
      <ActivitiesSchedule />
      <ActivitiesCta />
    </main>
  </DefaultLayout>
</template>
