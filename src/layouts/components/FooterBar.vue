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
          <div class="mt-sm flex items-center gap-md">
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
            </a>
            <a
              aria-label="Instagram"
              class="cursor-pointer text-primary transition-transform hover:scale-110"
              href="https://www.instagram.com/frankberroa5/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                aria-hidden="true"
                class="h-8 w-8 fill-current"
                viewBox="0 0 32 32"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
              >
                <g>
                  <path
                    d="M22.3,8.4c-0.8,0-1.4,0.6-1.4,1.4c0,0.8,0.6,1.4,1.4,1.4c0.8,0,1.4-0.6,1.4-1.4C23.7,9,23.1,8.4,22.3,8.4z"
                  />

                  <path
                    d="M16,10.2c-3.3,0-5.9,2.7-5.9,5.9s2.7,5.9,5.9,5.9s5.9-2.7,5.9-5.9S19.3,10.2,16,10.2z M16,19.9c-2.1,0-3.8-1.7-3.8-3.8   c0-2.1,1.7-3.8,3.8-3.8c2.1,0,3.8,1.7,3.8,3.8C19.8,18.2,18.1,19.9,16,19.9z"
                  />

                  <path
                    d="M20.8,4h-9.5C7.2,4,4,7.2,4,11.2v9.5c0,4,3.2,7.2,7.2,7.2h9.5c4,0,7.2-3.2,7.2-7.2v-9.5C28,7.2,24.8,4,20.8,4z M25.7,20.8   c0,2.7-2.2,5-5,5h-9.5c-2.7,0-5-2.2-5-5v-9.5c0-2.7,2.2-5,5-5h9.5c2.7,0,5,2.2,5,5V20.8z"
                  />
                </g>
              </svg>
            </a>
            <a
              aria-label="TikTok"
              class="cursor-pointer text-primary transition-transform hover:scale-110"
              href="https://www.tiktok.com/@frankberroa?_t=ZP-8t9JcoZW74Q&_r=1"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                aria-hidden="true"
                class="h-7 w-7 stroke-current fill-none"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21,7H20a4,4,0,0,1-4-4H12V14.5a2.5,2.5,0,1,1-4-2V8.18a6.5,6.5,0,1,0,8,6.32V9.92A8,8,0,0,0,20,11h1Z"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  fill="none"
                />
              </svg>
            </a>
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
        </div>
      </div>
    </div>
  </footer>
</template>
