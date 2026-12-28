<script setup lang="ts">
import type { Theme } from '@/composables/useTheme'

const title = 'Candelar — Pergunte, compartilhe e descubra'
const description =
  'Plataforma de conversação e perguntas e respostas (Q&A) inspirada na fluidez dos chats de IA, mas com foco na interação entre pessoas reais.'
const canonicalUrl = new URL('/', useRequestURL()).toString()

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: canonicalUrl,
  twitterTitle: title,
  twitterDescription: description,
})

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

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

    <main class="flex flex-1 flex-col items-center justify-center gap-8 px-6 text-center">
      <div class="flex max-w-2xl flex-col gap-4">
        <h1 class="font-display text-display-lg-mobile text-foreground md:text-display-lg">
          Uma conversa pode acender uma ideia
        </h1>
        <p class="text-body-lg text-muted-foreground">
          Pergunte, compartilhe e descubra. Um espaço para trocar ideias e aprender com pessoas
          reais
        </p>
      </div>

      <div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <AppButton
          as-child
          variant="ghost"
          size="lg"
          class="w-full sm:w-auto"
        >
          <NuxtLink to="/cadastrar">
            <Icon name="ph:user-plus-bold" />
            Criar conta
          </NuxtLink>
        </AppButton>
        <AppButton
          as-child
          size="lg"
          class="w-full sm:w-auto"
        >
          <NuxtLink to="/login">
            <Icon name="ph:sign-in-bold" />
            Login
          </NuxtLink>
        </AppButton>
      </div>
    </main>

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
