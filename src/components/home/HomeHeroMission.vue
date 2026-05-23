<script setup lang="ts">
import { useI18n } from "../../i18n";

const { t } = useI18n();
</script>

<template>
  <section
    class="relative overflow-hidden px-margin-mobile pb-xl pt-xl md:px-margin-desktop"
  >
    <div
      class="mx-auto grid max-w-container-max grid-cols-1 items-center gap-xl lg:grid-cols-2"
    >
      <div class="z-10">
        <span
          class="mb-md inline-block rounded-full bg-secondary-fixed px-4 py-1 font-label-md text-label-md text-on-secondary-fixed"
          >{{ t("home.tag") }}</span
        >
        <h1
          class="mb-md font-headline-xl-mobile text-headline-xl-mobile text-on-background md:font-headline-xl md:text-headline-xl"
        >
          {{ t("home.title") }}
          <span class="italic text-primary">{{ t("home.glow") }}</span>
        </h1>
        <p class="mb-lg font-body-lg text-body-lg text-on-surface-variant">
          {{ t("home.subtitle") }}
        </p>
      </div>
      <div class="group relative">
        <div
          class="absolute -inset-4 rounded-xl bg-primary-container/20 blur-3xl transition-all group-hover:bg-primary-container/30"
        ></div>
        <img
          alt="Happy children playing"
          class="tinted-shadow-primary relative aspect-[4/3] w-full rounded-xl object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvWHzAJ2MYtXk6PM26AjGR8bbMruV1wgwrT0kUgYVzWbXa_APbeKODyHnVyj6sywwaGnIXbx-xAu9_RExZr7lic2OUrlJQDFGbk_PxNA7dcGRpc9mS-JqsjXCCr_f583cDBcX_GRm2HctLKD22czSVy1cEcL-qkxE_nNKJ04MFx7tks_g6-b4tDVlEaEie7TMozVMswIjGFtDXNTyus_xgF7Ko27DoUmygrcGAu1VKvRjnkBJAGzkWdeSDGeVEPFLBBUSFE3E5ETE"
        />
        <div
          class="tinted-shadow-secondary absolute -bottom-6 -left-6 hidden rounded-lg bg-white p-4 md:block"
        >
          <div class="flex items-center gap-sm">
            <div class="rounded-full bg-secondary-container p-2">
              <span
                class="material-symbols-outlined text-on-secondary-container"
                >child_care</span
              >
            </div>
            <div>
              <div class="font-label-lg text-label-lg text-on-surface">
                {{ t("home.happyKids") }}
              </div>
              <div class="font-body-sm text-body-sm text-on-surface-variant">
                {{ t("home.happyKidsSub") }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-surface-container-low py-xl">
    <div
      class="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop"
    >
      <div class="mx-auto mb-xl max-w-2xl text-center">
        <h2 class="mb-md font-headline-lg text-headline-lg text-on-surface">
          {{ t("home.missionTitle") }}
        </h2>
        <p class="font-body-md text-body-md text-on-surface-variant">
          {{ t("home.missionText") }}
        </p>
      </div>
      <div class="grid grid-cols-1 gap-gutter md:grid-cols-3">
        <div
          class="tinted-shadow-primary rounded-xl bg-white p-lg text-center transition-transform hover:-translate-y-2"
        >
          <div
            class="mx-auto mb-md flex h-16 w-16 items-center justify-center rounded-full bg-primary-container/30 text-primary"
          >
            <span class="material-symbols-outlined text-4xl">favorite</span>
          </div>
          <h3 class="mb-sm font-headline-sm text-headline-sm text-on-surface">
            {{ t("home.value1Title") }}
          </h3>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            {{ t("home.value1Text") }}
          </p>
        </div>
        <div
          class="tinted-shadow-secondary rounded-xl bg-white p-lg text-center transition-transform hover:-translate-y-2"
        >
          <div
            class="mx-auto mb-md flex h-16 w-16 items-center justify-center rounded-full bg-secondary-container/30 text-secondary"
          >
            <span class="material-symbols-outlined text-4xl">lightbulb</span>
          </div>
          <h3 class="mb-sm font-headline-sm text-headline-sm text-on-surface">
            {{ t("home.value2Title") }}
          </h3>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            {{ t("home.value2Text") }}
          </p>
        </div>
        <div
          class="tinted-shadow-tertiary rounded-xl bg-white p-lg text-center transition-transform hover:-translate-y-2"
        >
          <div
            class="mx-auto mb-md flex h-16 w-16 items-center justify-center rounded-full bg-tertiary-container/30 text-tertiary"
          >
            <span class="material-symbols-outlined text-4xl">shield</span>
          </div>
          <h3 class="mb-sm font-headline-sm text-headline-sm text-on-surface">
            {{ t("home.value3Title") }}
          </h3>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            {{ t("home.value3Text") }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
