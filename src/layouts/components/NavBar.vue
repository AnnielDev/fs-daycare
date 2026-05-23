<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "../../i18n";

const { locale, setLocale, t } = useI18n();

const locales = ["en", "es"] as const;
const isMenuOpen = ref(false);

const closeMenu = () => {
  isMenuOpen.value = false;
};
</script>

<template>
  <nav
    class="sticky top-0 z-50 w-full bg-surface-container-low/90 shadow-sm backdrop-blur-md"
  >
    <div
      class="mx-auto flex max-w-container-max items-center justify-between px-margin-mobile py-4 md:px-margin-desktop"
    >
      <RouterLink
        class="font-headline-md text-headline-md font-bold text-primary"
        to="/"
        >FS Daycare</RouterLink
      >
      <div class="hidden items-center gap-lg md:flex">
        <RouterLink
          class="font-body-md text-body-md transition-colors duration-200"
          :class="
            $route.path === '/'
              ? 'border-b-2 border-primary pb-1 font-bold text-primary'
              : 'text-on-surface-variant hover:text-primary'
          "
          to="/"
        >
          {{ t("nav.home") }}
        </RouterLink>
        <RouterLink
          class="font-body-md text-body-md transition-colors duration-200"
          :class="
            $route.path === '/activities'
              ? 'border-b-2 border-primary pb-1 font-bold text-primary'
              : 'text-on-surface-variant hover:text-primary'
          "
          to="/activities"
        >
          {{ t("nav.activities") }}
        </RouterLink>
        <a
          class="font-body-md text-body-md text-on-surface-variant transition-colors duration-200 hover:text-primary"
          href="#"
          >{{ t("nav.pictures") }}</a
        >
        <div
          class="flex items-center rounded-lg border border-outline-variant/50 bg-surface-container-low p-1"
        >
          <button
            v-for="lang in locales"
            :key="lang"
            class="rounded px-2 py-1 text-xs font-semibold uppercase transition-colors"
            :class="
              locale === lang
                ? 'bg-primary/20 text-primary'
                : 'text-on-surface-variant hover:text-primary'
            "
            @click="setLocale(lang)"
          >
            {{ lang }}
          </button>
        </div>
      </div>
      <div class="flex items-center gap-sm md:hidden">
        <div
          class="flex items-center rounded-lg border border-outline-variant/50 bg-surface-container-low p-1"
        >
          <button
            v-for="lang in locales"
            :key="`mobile-${lang}`"
            class="rounded px-2 py-1 text-xs font-semibold uppercase transition-colors"
            :class="
              locale === lang
                ? 'bg-primary/20 text-primary'
                : 'text-on-surface-variant hover:text-primary'
            "
            @click="setLocale(lang)"
          >
            {{ lang }}
          </button>
        </div>
        <button
          class="rounded-md p-1 text-primary"
          :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span class="material-symbols-outlined text-3xl">{{
            isMenuOpen ? "close" : "menu"
          }}</span>
        </button>
      </div>
    </div>

    <div
      v-if="isMenuOpen"
      class="border-t border-outline-variant/40 bg-surface-container-low px-margin-mobile pb-4 pt-3 md:hidden"
    >
      <div class="flex flex-col gap-2">
        <RouterLink
          class="rounded-md px-3 py-2 font-body-md text-body-md"
          :class="
            $route.path === '/'
              ? 'bg-primary/15 font-semibold text-primary'
              : 'text-on-surface-variant'
          "
          to="/"
          @click="closeMenu"
        >
          {{ t("nav.home") }}
        </RouterLink>
        <RouterLink
          class="rounded-md px-3 py-2 font-body-md text-body-md"
          :class="
            $route.path === '/activities'
              ? 'bg-primary/15 font-semibold text-primary'
              : 'text-on-surface-variant'
          "
          to="/activities"
          @click="closeMenu"
        >
          {{ t("nav.activities") }}
        </RouterLink>
        <a
          class="rounded-md px-3 py-2 font-body-md text-body-md text-on-surface-variant"
          href="#"
          >{{ t("nav.pictures") }}</a
        >
      </div>
    </div>
  </nav>
</template>
