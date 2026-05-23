<script setup lang="ts">
import { useI18n } from "../../i18n";

const { t } = useI18n();
</script>

<template>
  <section class="mb-xl">
    <div class="mb-lg text-center">
      <h2 class="mb-sm font-headline-lg text-headline-lg">
        {{ t("activities.scheduleTitle") }}
      </h2>
      <p class="font-body-md text-body-md text-on-surface-variant">
        {{ t("activities.scheduleSubtitle") }}
      </p>
    </div>
    <div
      class="rounded-xl border border-outline-variant/30 bg-surface-container p-md md:p-lg"
    >
      <div class="space-y-base">
        <div
          class="group flex flex-col gap-md rounded-lg border border-outline-variant/10 bg-surface p-md transition-all hover:shadow-sm md:flex-row md:items-center"
        >
          <div
            class="flex items-center gap-sm font-label-lg text-primary md:w-32"
          >
            <span class="material-symbols-outlined text-[18px]">wb_sunny</span
            >09:30 AM
          </div>
          <div class="flex-grow">
            <h4 class="mb-xs font-headline-sm text-[18px]">
              {{ t("activities.s1Title") }}
            </h4>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              {{ t("activities.s1Text") }}
            </p>
          </div>
          <div class="flex gap-xs">
            <span
              class="rounded-full bg-primary-container/20 px-sm py-1 font-label-md text-[10px] text-on-primary-container"
              >{{ t("activities.labelColor") }}</span
            >
          </div>
        </div>
        <div
          class="group flex flex-col gap-md rounded-lg border border-outline-variant/10 bg-surface p-md transition-all hover:shadow-sm md:flex-row md:items-center"
        >
          <div
            class="flex items-center gap-sm font-label-lg text-primary md:w-32"
          >
            <span class="material-symbols-outlined text-[18px]">texture</span
            >11:30 AM
          </div>
          <div class="flex-grow">
            <h4 class="mb-xs font-headline-sm text-[18px]">
              {{ t("activities.s2Title") }}
            </h4>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              {{ t("activities.s2Text") }}
            </p>
          </div>
          <div class="flex gap-xs">
            <span
              class="rounded-full bg-secondary-container/20 px-sm py-1 font-label-md text-[10px] text-on-secondary-container"
              >{{ t("activities.labelSensory") }}</span
            >
          </div>
        </div>
        <div
          class="group flex flex-col gap-md rounded-lg border-2 border-tertiary-container/30 bg-tertiary-fixed/10 p-md transition-all hover:shadow-sm md:flex-row md:items-center"
        >
          <div
            class="flex items-center gap-sm font-label-lg text-tertiary md:w-32"
          >
            <span class="material-symbols-outlined text-[18px]">star</span>02:30
            PM
          </div>
          <div class="flex-grow">
            <h4 class="mb-xs font-headline-sm text-[18px]">
              {{ t("activities.s3Title") }}
            </h4>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              {{ t("activities.s3Text") }}
            </p>
          </div>
          <div class="flex gap-xs">
            <span
              class="rounded-full bg-tertiary-container px-sm py-1 font-label-md text-[10px] text-on-tertiary-container"
              >{{ t("activities.labelCreativity") }}</span
            >
          </div>
        </div>
        <div
          class="group flex flex-col gap-md rounded-lg border border-outline-variant/10 bg-surface p-md transition-all hover:shadow-sm md:flex-row md:items-center"
        >
          <div
            class="flex items-center gap-sm font-label-lg text-primary md:w-32"
          >
            <span class="material-symbols-outlined text-[18px]"
              >gallery_thumbnail</span
            >04:30 PM
          </div>
          <div class="flex-grow">
            <h4 class="mb-xs font-headline-sm text-[18px]">
              {{ t("activities.s4Title") }}
            </h4>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              {{ t("activities.s4Text") }}
            </p>
          </div>
          <div class="flex gap-xs">
            <span
              class="rounded-full bg-primary-container/20 px-sm py-1 font-label-md text-[10px] text-on-primary-container"
              >{{ t("activities.labelSocial") }}</span
            >
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
