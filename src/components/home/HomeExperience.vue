<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useI18n } from "@/i18n";

const { t } = useI18n();

const isImageOpen = ref(false);

const openImage = () => {
  isImageOpen.value = true;
};

const closeImage = () => {
  isImageOpen.value = false;
};

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === "Escape") {
    closeImage();
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeyDown);
});
</script>

<template>
  <!-- <section class="py-xl">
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
  </section> -->

  <section class="bg-white py-xl">
    <div
      class="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop"
    >
      <div class="mb-xl text-center">
        <h2 class="font-headline-lg text-headline-lg text-on-surface">
          {{ t("home.ownersTitle") }}
        </h2>
      </div>

      <div class="flex flex-col items-center text-center">
        <div
          class="tinted-shadow-primary mb-md h-48 w-48 cursor-pointer overflow-hidden rounded-full border-4 border-primary-container/20 transition-transform duration-300 hover:scale-105"
          @click="openImage"
        >
          <img
            alt="Owners"
            class="h-full w-full object-cover"
            src="/owners.png"
          />
        </div>
        <h3 class="font-headline-sm text-headline-sm text-on-surface">
          Frank Berroa
        </h3>
        <p
          class="mb-sm font-label-md text-label-md uppercase tracking-wider text-primary"
        >
          {{ t("home.role") }}
        </p>
        <!-- <p
          class="px-md max-w-96 font-body-sm text-body-sm text-on-surface-variant"
        >
          {{ t("home.sarahText") }}
        </p> -->
      </div>
    </div>
  </section>

  <!-- Image Preview Modal -->
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isImageOpen"
      class="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      @click="closeImage"
    >
      <div
        class="relative max-h-[85vh] max-w-[90vw] transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-transform duration-300"
        @click.stop
      >
        <img
          alt="Owners Preview"
          class="h-auto max-h-[80vh] w-auto max-w-full object-contain"
          src="/owners.png"
        />
      </div>
    </div>
  </Transition>
</template>
