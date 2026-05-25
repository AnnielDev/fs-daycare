<script setup lang="ts">
import { useI18n } from "@/i18n";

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
            <a
              aria-label="Facebook"
              class="cursor-pointer text-primary transition-transform hover:scale-110"
              href="https://www.facebook.com/frank.berroa1/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                aria-hidden="true"
                class="h-6 w-6 fill-current"
                viewBox="0 0 24 24"
              >
                <path
                  d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.02 4.388 11.01 10.125 11.927v-8.437H7.078v-3.49h3.047V9.41c0-3.017 1.792-4.686 4.533-4.686 1.313 0 2.686.236 2.686.236v2.963h-1.514c-1.491 0-1.956.93-1.956 1.885v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.083 24 18.093 24 12.073z"
                />
              </svg>
            </a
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
