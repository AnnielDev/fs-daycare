<script setup lang="ts">
import { useI18n } from "../../i18n";

const { t } = useI18n();
</script>

<template>
  <header class="mb-xl text-center md:text-left">
    <div
      class="mb-md inline-flex items-center gap-base rounded-full bg-secondary-fixed px-md py-xs text-on-secondary-fixed"
    >
      <span class="material-symbols-outlined text-[20px]">palette</span>
      <span class="font-label-lg">{{ t("activities.tag") }}</span>
    </div>
    <h1
      class="mb-md font-headline-xl text-headline-xl-mobile text-on-surface md:text-headline-xl"
    >
      {{ t("activities.title") }}
    </h1>
    <p class="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
      {{ t("activities.subtitle") }}
    </p>
  </header>
</template>
