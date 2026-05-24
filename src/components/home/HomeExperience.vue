<script setup lang="ts">
import { useI18n } from "../../i18n";

const { t } = useI18n();
</script>

<template>
  <section class="py-xl">
    <div
      class="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop"
    >
      <div class="grid grid-cols-1 gap-gutter md:grid-cols-12">
        <div
          class="flex flex-col justify-between rounded-xl bg-tertiary-container/20 p-lg md:col-span-7"
        >
          <div>
            <span
              class="material-symbols-outlined mb-md text-5xl text-tertiary"
              style="font-variation-settings: 'FILL' 1"
              >verified_user</span
            >
            <h2
              class="mb-md font-headline-lg text-headline-lg text-on-tertiary-container"
            >
              {{ t("home.safetyTitle") }}
            </h2>
            <p
              class="mb-lg font-body-md text-body-md text-on-tertiary-container/80"
            >
              {{ t("home.safetyText") }}
            </p>
          </div>
          <div class="flex flex-wrap gap-sm">
            <span
              class="flex items-center gap-xs rounded-full bg-white/50 px-4 py-2 font-label-md text-label-md text-tertiary"
              ><span class="material-symbols-outlined text-sm"
                >check_circle</span
              >{{ t("home.safetyChip1") }}</span
            >
            <span
              class="flex items-center gap-xs rounded-full bg-white/50 px-4 py-2 font-label-md text-label-md text-tertiary"
              ><span class="material-symbols-outlined text-sm"
                >check_circle</span
              >{{ t("home.safetyChip2") }}</span
            >
            <span
              class="flex items-center gap-xs rounded-full bg-white/50 px-4 py-2 font-label-md text-label-md text-tertiary"
              ><span class="material-symbols-outlined text-sm"
                >check_circle</span
              >{{ t("home.safetyChip3") }}</span
            >
          </div>
        </div>

        <div
          class="relative h-80 overflow-hidden rounded-xl md:col-span-5 md:h-auto"
        >
          <img
            alt="Learning environment"
            class="absolute inset-0 h-full w-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCab-hKxhOtEBDC_iNxi9PbIx_MRKbiZfrqI_bfMQY8o7OKIrKQ5fUGCI6QFxxi8f-cy14Hu8qdCUyiSbvrhbuiep5cLvXI3OuGz32srkDI9-yrfztSN-Sf3tBaUYgiK_tucnqRvW58-wp1C5Zc7tF_5Z0fJ3cx_pMl2cVnyqqTIPpOI-1Ihytg3ISsKzcLQru4eiArzYQhNRVjAXQXJaFydpl4fJ3xuXJ26IxrHvE5fLktt_q6pI6_MiRFYgWyMJGJxOBfHxfBZOs"
          />
        </div>

        <div class="rounded-xl bg-secondary-fixed p-lg md:col-span-12">
          <div
            class="flex flex-col items-center justify-between gap-lg md:flex-row"
          >
            <div>
              <h3
                class="mb-sm font-headline-md text-headline-md text-on-secondary-fixed"
              >
                {{ t("home.stageTitle") }}
              </h3>
              <p
                class="font-body-md text-body-md text-on-secondary-fixed-variant"
              >
                {{ t("home.stageText") }}
              </p>
            </div>
            <div
              class="flex w-full gap-md overflow-x-auto pb-4 md:w-auto md:pb-0"
            >
              <div
                class="tinted-shadow-secondary min-w-45 rounded-lg bg-white px-8 py-6 text-center"
              >
                <div class="text-headline-sm font-bold text-secondary">
                  {{ t("home.infants") }}
                </div>
                <div class="text-body-sm text-on-surface-variant">
                  6 - 18 Months
                </div>
              </div>
              <div
                class="tinted-shadow-secondary min-w-45 rounded-lg bg-white px-8 py-6 text-center"
              >
                <div class="text-headline-sm font-bold text-secondary">
                  {{ t("home.toddlers") }}
                </div>
                <div class="text-body-sm text-on-surface-variant">
                  18m - 3 Years
                </div>
              </div>
              <div
                class="tinted-shadow-secondary min-w-45 rounded-lg bg-white px-8 py-6 text-center"
              >
                <div class="text-headline-sm font-bold text-secondary">
                  {{ t("home.preschool") }}
                </div>
                <div class="text-body-sm text-on-surface-variant">
                  3 - 5 Years
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-white py-xl">
    <div
      class="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop"
    >
      <div class="mb-xl text-center">
        <h2 class="font-headline-lg text-headline-lg text-on-surface">
          {{ t("home.ownersTitle") }}
        </h2>
      </div>
      <div class="mx-auto grid max-w-4xl grid-cols-1 gap-xl md:grid-cols-2">
        <div class="flex flex-col items-center text-center">
          <div
            class="tinted-shadow-primary mb-md h-48 w-48 overflow-hidden rounded-full border-4 border-primary-container/20"
          >
            <img
              alt="Sarah - Co-owner"
              class="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCESnVeGFFDzGvxZ12XbPH1JDZJY2MnKXxtjqR_DsM5Coryg1ZoiXSkLFWV7K87U1PHhT7WCiR2XaGeoBPBdGEOJAddG50ZY-Jf3bgztFkdq1LTh27QY1xoloTgl-AQk7QSFNFcz3jUt7tQHr7VA1ZPo8ox4tFUhL-stQMcqnocaF87t-VAHslhIKIJL06ryVcROTJT3c8EKhbwqqM3CtBE0eAj1fvF35bs6mEbbbakqbiT_5VbyVe4qop82ZCCOiPpaZ5EWwdLv94"
            />
          </div>
          <h3 class="font-headline-sm text-headline-sm text-on-surface">
            Sarah Mitchell
          </h3>
          <p
            class="mb-sm font-label-md text-label-md uppercase tracking-wider text-primary"
          >
            {{ t("home.sarahRole") }}
          </p>
          <p class="px-md font-body-sm text-body-sm text-on-surface-variant">
            {{ t("home.sarahText") }}
          </p>
        </div>
        <div class="flex flex-col items-center text-center">
          <div
            class="tinted-shadow-tertiary mb-md h-48 w-48 overflow-hidden rounded-full border-4 border-tertiary-container/20"
          >
            <img
              alt="David - Co-owner"
              class="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfPbd0fONT0Vi42Gvi1IcY4P2HrKhm1SdepWMcnQJLsFM1ldrVPvVdMucQcC4x4dWKxw-AExz0lAPOEW0a25yzMjwTcqS5NG6OIGHVQ4HZ1XJDblBvHveyecSlZRgDQpAT4KLplUy2oym17ye9NePs6SIffpbwTSbniYNmJi5NDcE3FUA0u8SgsTn6SQuCPHWRUITQANlpw1QuZFb7oq8eHA6Bf70TSOitijf3YrQTDV80tCQ9r1XRk3KtBZbRymQVfEzSfXX5J1o"
            />
          </div>
          <h3 class="font-headline-sm text-headline-sm text-on-surface">
            David Mitchell
          </h3>
          <p
            class="mb-sm font-label-md text-label-md uppercase tracking-wider text-tertiary"
          >
            {{ t("home.davidRole") }}
          </p>
          <p class="px-md font-body-sm text-body-sm text-on-surface-variant">
            {{ t("home.davidText") }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
