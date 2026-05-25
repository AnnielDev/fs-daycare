<script setup lang="ts">
import { useI18n } from "@/i18n";

const { t } = useI18n();
</script>

<template>
  <!-- <section
    class="relative overflow-hidden rounded-xl bg-primary p-lg text-center text-on-primary md:p-xl"
  >
    <div class="relative z-10">
      <h2 class="mb-md font-headline-lg text-headline-lg">
        {{ t("activities.ctaTitle") }}
      </h2>
      <p class="mx-auto mb-lg font-body-lg text-body-lg opacity-90">
        {{ t("activities.ctaText") }}
      </p>
      <div class="flex flex-col justify-center gap-md sm:flex-row">
        <button
          class="rounded-full bg-white px-xl py-md font-label-lg text-primary shadow-lg transition-colors hover:bg-surface-container-low"
        >
          {{ t("activities.ctaVisit") }}
        </button>
        <button
          class="rounded-full border-2 border-white/40 px-xl py-md font-label-lg text-white transition-colors hover:bg-white/10"
        >
          {{ t("activities.ctaCatalog") }}
        </button>
      </div>
    </div>
    <div
      class="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl"
    ></div>
    <div
      class="absolute -bottom-10 -left-10 h-60 w-60 rounded-full bg-primary-container/20 blur-3xl"
    ></div>
  </section> -->
</template>
