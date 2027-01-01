<script setup lang="ts">
const title = 'Candelar — Pergunte, compartilhe e descubra'
const description =
  'Plataforma de conversação e perguntas e respostas (Q&A) inspirada na fluidez dos chats de IA, mas com foco na interação entre pessoas reais.'
const canonicalUrl = new URL('/', useRequestURL()).toString()

definePageMeta({
  layout: 'public',
})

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
</script>

<template>
  <main class="flex flex-1 flex-col items-center justify-center gap-8 px-6 text-center">
    <div class="flex max-w-2xl flex-col gap-4">
      <h1 class="font-display text-display-lg-mobile text-foreground md:text-display-lg">
        Uma conversa pode acender uma ideia
      </h1>
      <p class="text-body-lg text-muted-foreground">
        Pergunte, compartilhe e descubra. Um espaço para trocar ideias e aprender com pessoas reais
      </p>
    </div>

    <div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
      <AppButton
        as-child
        variant="ghost"
        size="lg"
        class="w-full sm:w-auto"
      >
        <NuxtLink :to="$localePath('register')">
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
</template>
