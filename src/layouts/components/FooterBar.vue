<script setup lang="ts">
import { useI18n } from "../../i18n";

const { t } = useI18n();
</script>

<template>
  <footer class="w-full bg-surface-container shadow-inner">
    <div
      class="mx-auto max-w-container-max px-margin-mobile py-xl md:px-margin-desktop"
    >
      <div class="grid grid-cols-1 gap-gutter md:grid-cols-3">
        <div class="flex flex-col gap-sm">
          <div class="font-headline-sm text-headline-sm font-bold text-primary">
            FS Daycare
          </div>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            {{ t("footer.copy") }}
          </p>
          <div class="mt-sm flex gap-md">
            <span
              class="material-symbols-outlined cursor-pointer text-primary transition-transform hover:scale-110"
              >menu_book</span
            >
            <span
              class="material-symbols-outlined cursor-pointer text-primary transition-transform hover:scale-110"
              >camera_alt</span
            >
          </div>
        </div>

        <div class="grid grid-cols-2 gap-md">
          <div class="flex flex-col gap-sm">
            <h4 class="mb-xs font-label-lg text-label-lg text-secondary">
              {{ t("footer.quickLinks") }}
            </h4>
            <a
              class="font-body-sm text-body-sm text-on-surface-variant underline transition-all hover:text-primary"
              href="#"
              >{{ t("footer.about") }}</a
            >
            <a
              class="font-body-sm text-body-sm text-on-surface-variant underline transition-all hover:text-primary"
              href="#"
              >{{ t("footer.careers") }}</a
            >
            <a
              class="font-body-sm text-body-sm text-on-surface-variant underline transition-all hover:text-primary"
              href="#"
              >{{ t("footer.privacy") }}</a
            >
          </div>
          <div class="flex flex-col gap-sm">
            <h4 class="mb-xs font-label-lg text-label-lg text-secondary">
              {{ t("footer.support") }}
            </h4>
            <a
              class="font-body-sm text-body-sm text-on-surface-variant underline transition-all hover:text-primary"
              href="#"
              >{{ t("footer.contact") }}</a
            >
            <a
              class="font-body-sm text-body-sm text-on-surface-variant underline transition-all hover:text-primary"
              href="#"
              >{{ t("footer.faqs") }}</a
            >
          </div>
        </div>

        <div class="flex flex-col gap-sm">
          <h4 class="mb-xs font-label-lg text-label-lg text-secondary">
            {{ t("footer.visit") }}
          </h4>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            {{ t("footer.hours") }}
          </p>
          <p class="font-body-sm text-body-sm text-on-surface-variant">
            {{ t("footer.weekdays") }}
          </p>
          <button
            class="mt-md w-fit rounded-full bg-tertiary px-6 py-2 font-label-lg text-label-lg text-on-tertiary transition-transform hover:scale-105"
          >
            {{ t("footer.scheduleTour") }}
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
