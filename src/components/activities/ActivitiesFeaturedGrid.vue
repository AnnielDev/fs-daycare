<script setup lang="ts">
import { useI18n } from "../../i18n";

const { t } = useI18n();
</script>

<template>
  <section class="mb-xl grid grid-cols-1 gap-gutter md:grid-cols-12">
    <div
      class="tinted-shadow-primary flex flex-col overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container-lowest md:col-span-8 md:flex-row"
    >
      <div class="h-64 overflow-hidden md:h-auto md:w-1/2">
        <img
          alt="Manos pintando con dedos"
          class="h-full w-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUW_8G6BHkKuvKalsEauU_ZEb_eV4_8ZGuddJjlVNj2o7Utxzm5y2CGVPwUH6h6fF4EoS3d6DFu1q8m-Lag_gua4miLR35OmS9syGwYPhFjLw8K5mgNQUMpftRqVovWDZcQjg1VzsrtMBrVdy8gw5KbeZiXGrPv0V60Y9KzD88Eh6A1xQTAM-P1vHLuMz6XMo8984-UTga_DblqdjmeR_qvt7JoMC_HQtA3qetkSOy9PiLY4CQgtJgOSUIgE8Do0dau0fgmVR7o5s"
        />
      </div>
      <div class="flex flex-col justify-center p-lg md:w-1/2">
        <div class="mb-sm flex items-center gap-sm text-tertiary">
          <span class="material-symbols-outlined">brush</span
          ><span class="font-label-lg">{{ t("activities.card1Badge") }}</span>
        </div>
        <h3 class="mb-sm font-headline-md text-headline-md">
          {{ t("activities.card1Title") }}
        </h3>
        <p class="mb-md font-body-md text-body-md text-on-surface-variant">
          {{ t("activities.card1Text") }}
        </p>
        <span
          class="self-start rounded-full bg-tertiary-container px-md py-xs font-label-md text-on-tertiary-container"
          >09:30 AM - 10:15 AM</span
        >
      </div>
    </div>
    <div
      class="tinted-shadow-primary flex flex-col rounded-xl border border-primary/10 bg-primary-container/10 p-lg md:col-span-4"
    >
      <div
        class="mb-md flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-on-primary-container"
      >
        <span class="material-symbols-outlined">category</span>
      </div>
      <h3 class="mb-sm font-headline-sm text-headline-sm">
        {{ t("activities.card2Title") }}
      </h3>
      <p class="mb-md font-body-md text-body-md text-on-surface-variant">
        {{ t("activities.card2Text") }}
      </p>
      <div class="mt-auto h-40 overflow-hidden rounded-lg">
        <img
          alt="Escultura de sol en arcilla"
          class="h-full w-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3-mrle5vWgRjuQKHHe48XBwwNdwCHiT91eRwwic_T2BpN8t6tTE4czcZ1eXY9aEEp7Tu6uBOiXT2XRJmA2S_rjHti9aS1eqnDTcV1DYyqR0d9hBBTv-Xbipb9qxc-HYAvjiMqG0SQBUcKFGSCjVq4d-INcdxQo5EEKEgr7PRfz8z96RKIXyWkJ58qWKTn6AZ3kQoDu-9eLAnlNj1X37qDr9Ps-2F1MZQvotrOyrLXoytWQhUkUHMUUTQuWxVwGxW9BikziJHjLnM"
        />
      </div>
    </div>
    <div
      class="tinted-shadow-secondary flex items-center gap-lg rounded-xl border border-secondary/10 bg-secondary-fixed/30 p-lg md:col-span-6"
    >
      <div
        class="hidden h-24 w-24 shrink-0 overflow-hidden rounded-full sm:block"
      >
        <img
          alt="Nino haciendo collage"
          class="h-full w-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfjDXqyBUmEpjQFl5ylcdqatMkRFb_7m0mxGaXbOa3yl5z9M7moU_wkREqoZHpovvJlsdGTzEtM5royUvpok2NTwq46pg5xUGLoeox5Aj-eYztPVPjls-Hk9_gpMB_DpAg4pbdNhLZJ7PjbCVOCX3iMuKHI3UBNdLBIGKL2c2PmNVdqihuUpBd4DJjfH9L2Tz-vqSxUo4n7MpRLtNcmTpvk_drOhxJRtjG3di6YgJ4vrerAFse5g2tbEHwbX4PGmDJ_B-FgDc-KDM"
        />
      </div>
      <div>
        <div class="mb-xs flex items-center gap-sm text-secondary">
          <span class="material-symbols-outlined">forest</span>
          <h3 class="font-headline-sm text-headline-sm">
            {{ t("activities.card3Title") }}
          </h3>
        </div>
        <p class="font-body-md text-body-md text-on-surface-variant">
          {{ t("activities.card3Text") }}
        </p>
      </div>
    </div>
    <div
      class="tinted-shadow-tertiary flex items-center gap-lg rounded-xl border border-tertiary/10 bg-tertiary-fixed/30 p-lg md:col-span-6"
    >
      <div
        class="hidden h-24 w-24 shrink-0 overflow-hidden rounded-full sm:block"
      >
        <img
          alt="Materiales de arte coloridos"
          class="h-full w-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXsaVlj9s8-JZn4DdfLlD8hbxxFq8fpplt13I-34k4XJriFBcsDftbQ9Qi3QFEJnONGdsrwaX0Aa97eGpaA_CCQEmZVBdFXu2IGsDqoSS0_GISTM3wtcrClwUfrFLIC4AHg-MzrLO_mLDOzpYFLngJ_AMOS1gSJhzQdV4B8lcCOH2IfxkDwr0_9lMRftOJHDPDoK__ZMaCtvMty3b1sMFG4UQqks2Xrf9DfYih81Ec2ca4cc8-qyJxLBcr61B4DqztA4wVvrdAt0k"
        />
      </div>
      <div>
        <div class="mb-xs flex items-center gap-sm text-tertiary">
          <span class="material-symbols-outlined">inventory_2</span>
          <h3 class="font-headline-sm text-headline-sm">
            {{ t("activities.card4Title") }}
          </h3>
        </div>
        <p class="font-body-md text-body-md text-on-surface-variant">
          {{ t("activities.card4Text") }}
        </p>
      </div>
    </div>
  </section>
</template>
