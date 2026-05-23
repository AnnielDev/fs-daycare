<script setup lang="ts">
import HomeExperience from "../components/home/HomeExperience.vue";
import HomeHeroMission from "../components/home/HomeHeroMission.vue";
import HomeSocialContact from "../components/home/HomeSocialContact.vue";
import DefaultLayout from "../layouts/DefaultLayout.vue";
</script>

<template>
  <DefaultLayout>
    <main>
      <HomeHeroMission />
      <HomeExperience />
      <HomeSocialContact />
    </main>
  </DefaultLayout>
</template>
