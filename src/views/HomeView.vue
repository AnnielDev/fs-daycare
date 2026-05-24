<script setup lang="ts">
import HomeExperience from "@/components/home/HomeExperience.vue";
import HomeHeroMission from "@/components/home/HomeHeroMission.vue";
import HomeSocialContact from "@/components/home/HomeSocialContact.vue";
import MainLayout from "@/layouts/MainLayout.vue";
</script>

<template>
  <MainLayout>
    <main>
      <HomeHeroMission />
      <HomeExperience />
      <HomeSocialContact />
    </main>
  </MainLayout>
</template>
