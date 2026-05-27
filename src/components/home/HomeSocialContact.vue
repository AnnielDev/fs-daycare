<script setup lang="ts">
import { useI18n } from "@/i18n";

const { t } = useI18n();
</script>

<template>
  <!-- <section class="overflow-hidden bg-surface-container py-xl">
    <div
      class="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop"
    >
      <h2
        class="mb-xl text-center font-headline-lg text-headline-lg text-on-surface"
      >
        {{ t("home.testimonialsTitle") }}
      </h2>
      <div class="flex snap-x snap-mandatory gap-gutter overflow-x-auto pb-lg">
        <div
          class="tinted-shadow-primary w-[88%] min-w-70 snap-center rounded-xl bg-white p-md sm:w-[78%] sm:p-lg md:min-w-100"
        >
          <div class="mb-md flex gap-xs text-primary">
            <span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span>
          </div>
          <p
            class="mb-lg font-body-sm text-body-sm italic text-on-surface sm:font-body-md sm:text-body-md"
          >
            "{{ t("home.testimonial1") }}"
          </p>
          <div class="flex items-center gap-md">
            <div class="h-12 w-12 rounded-full bg-primary-container"></div>
            <div>
              <div class="font-label-lg text-label-lg text-on-surface">
                Elena Rodriguez
              </div>
              <div class="font-body-sm text-body-sm text-on-surface-variant">
                {{ t("home.testimonial1Meta") }}
              </div>
            </div>
          </div>
        </div>
        <div
          class="tinted-shadow-secondary w-[88%] min-w-70 snap-center rounded-xl bg-white p-md sm:w-[78%] sm:p-lg md:min-w-100"
        >
          <div class="mb-md flex gap-xs text-secondary">
            <span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span>
          </div>
          <p
            class="mb-lg font-body-sm text-body-sm italic text-on-surface sm:font-body-md sm:text-body-md"
          >
            "{{ t("home.testimonial2") }}"
          </p>
          <div class="flex items-center gap-md">
            <div class="h-12 w-12 rounded-full bg-secondary-container"></div>
            <div>
              <div class="font-label-lg text-label-lg text-on-surface">
                Mark Thompson
              </div>
              <div class="font-body-sm text-body-sm text-on-surface-variant">
                {{ t("home.testimonial2Meta") }}
              </div>
            </div>
          </div>
        </div>
        <div
          class="tinted-shadow-tertiary w-[88%] min-w-70 snap-center rounded-xl bg-white p-md sm:w-[78%] sm:p-lg md:min-w-100"
        >
          <div class="mb-md flex gap-xs text-tertiary">
            <span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span
            ><span class="material-symbols-outlined icon-filled">star</span>
          </div>
          <p
            class="mb-lg font-body-sm text-body-sm italic text-on-surface sm:font-body-md sm:text-body-md"
          >
            "{{ t("home.testimonial3") }}"
          </p>
          <div class="flex items-center gap-md">
            <div class="h-12 w-12 rounded-full bg-tertiary-container"></div>
            <div>
              <div class="font-label-lg text-label-lg text-on-surface">
                Jessica Chen
              </div>
              <div class="font-body-sm text-body-sm text-on-surface-variant">
                {{ t("home.testimonial3Meta") }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> -->

  <section class="py-xl">
    <div
      class="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop"
    >
      <div
        class="tinted-shadow-primary flex flex-col overflow-hidden rounded-xl bg-white md:flex-row"
      >
        <div class="p-lg md:w-1/2 lg:p-xl">
          <h2 class="mb-md font-headline-lg text-headline-lg text-on-surface">
            {{ t("home.contactTitle") }}
          </h2>
          <p class="mb-lg font-body-md text-body-md text-on-surface-variant">
            {{ t("home.contactText") }}
          </p>
          <div class="space-y-md">
            <div class="flex items-center gap-md">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container/20 text-primary"
              >
                <span class="material-symbols-outlined">schedule</span>
              </div>
              <div>
                <div class="font-label-lg text-label-lg">
                  {{ t("home.hoursTitle") }}
                </div>
                <div class="font-body-sm text-body-sm">
                  {{ t("home.hoursText") }}
                </div>
              </div>
            </div>
            <div class="flex items-center gap-md">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-container/20 text-secondary"
              >
                <span class="material-symbols-outlined">call</span>
              </div>
              <div>
                <div class="font-label-lg text-label-lg">
                  {{ t("home.phoneTitle") }}
                </div>
                <div class="font-body-sm text-body-sm">+1 484-506-3720</div>
              </div>
            </div>
            <div class="flex items-center gap-md">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container/20 text-primary"
              >
                <span class="material-symbols-outlined">email</span>
              </div>
              <div>
                <div class="font-label-lg text-label-lg">Email</div>
                <div class="font-body-sm text-body-sm">
                  <a
                    class="text-primary hover:underline"
                    href="mailto:FSDAYCARE1114@GMAIL.COM"
                    >FSDAYCARE1114@GMAIL.COM</a
                  >
                  <br />
                  <a
                    class="text-primary hover:underline"
                    href="mailto:frankberroa5@gmail.com"
                    >frankberroa5@gmail.com</a
                  >
                </div>
              </div>
            </div>
            <div class="flex items-center gap-md">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary-container/20 text-tertiary"
              >
                <span class="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <div class="font-label-lg text-label-lg">
                  {{ t("home.locationTitle") }}
                </div>
                <div class="font-body-sm text-body-sm">
                  1114 W Liberty st allentown P.A 18102
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="h-100 bg-surface-container-high md:h-auto md:w-1/2">
          <img
            alt="Map location placeholder"
            class="h-full w-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfe6_fVQLPrD84KCSE3OzriI5b3EhGE8D30T-vWJxpfaQE51Ier2zK4orz8JOdPVyKmZHtAwK4bXPKW7ZVCUlivy6VdrXT3pyVsZnALKCHkWn4FNkJ5uTOPD-r7UBV9KK4l8Nl_mpwqsBD9qAMAJ0KOtqWiXin3Xhfes6rBc1aj27SgZMcgCqHOyUXk4-SEatdmvYz_ayXOmvtnh3C79RACDGsKYyBx7Xn__grckar8sS6sLSPZulrQsz-xvI_U1eqNOy-wYjHWFQ"
          />
        </div>
      </div>
    </div>
  </section>
</template>
