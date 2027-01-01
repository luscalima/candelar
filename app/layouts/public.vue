<script setup lang="ts">
import type { Theme } from '@/composables/useTheme'

const { theme, toggleTheme } = useTheme()

const currentYear = new Date().getFullYear()

const themeIcons: Record<Theme, string> = {
  light: 'ph:sun-bold',
  dark: 'ph:moon-bold',
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-background">
    <header class="flex items-center justify-between px-6 py-4">
      <div class="flex select-none items-center gap-2">
        <NuxtImg
          src="/logo_light.svg"
          alt="Candelar"
          class="h-8 w-8 select-none dark:hidden"
          draggable="false"
        />
        <NuxtImg
          src="/logo_dark.svg"
          alt="Candelar"
          class="hidden h-8 w-8 select-none dark:block"
          draggable="false"
        />
        <span class="font-display text-xl text-foreground">Candelar</span>
      </div>
      <AppTooltipSimple content="Trocar tema">
        <AppToggle
          aria-label="Toggle theme"
          @click="toggleTheme"
        >
          <Icon :name="themeIcons[theme]" />
        </AppToggle>
      </AppTooltipSimple>
    </header>

    <slot />

    <footer
      class="flex flex-col gap-4 border-t border-border px-6 py-4 text-body-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="flex items-center gap-1.5">
        <NuxtImg
          src="/favicon_light_32.png"
          alt=""
          aria-hidden="true"
          class="h-4 w-4 select-none shrink-0 grayscale dark:invert"
          draggable="false"
        />
        <p>© {{ currentYear }} Candelar. Não é IA.</p>
      </div>

      <nav
        aria-label="Links do rodapé"
        class="flex flex-wrap items-center gap-x-4 gap-y-2 sm:justify-end"
      >
        <a
          href="https://github.com/luscalima/candelar"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-foreground"
        >
          Github
        </a>
        <a
          href="#"
          class="transition-colors hover:text-foreground"
        >
          Sobre
        </a>
        <NuxtLink
          to="/status"
          class="transition-colors hover:text-foreground"
        >
          Status
        </NuxtLink>
        <a
          href="#"
          class="transition-colors hover:text-foreground"
        >
          Termos de Uso
        </a>
      </nav>
    </footer>
  </div>
</template>
