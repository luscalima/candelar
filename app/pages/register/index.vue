<script setup lang="ts">
const showPassword = ref(false)

definePageMeta({
  layout: 'public',
  i18n: {
    paths: {
      'pt-BR': '/cadastrar',
    },
  },
})

useSeo({
  title: 'Criar conta',
  description:
    'Crie sua conta gratuita na Candelar para perguntar, compartilhar e descobrir ideias com pessoas reais.',
})

const { handleSubmit, isSubmitting } = useValidate(z =>
  z.object({
    username: z
      .string()
      .trim()
      .min(1, 'Informe um nome de usuário')
      .min(3, 'O nome de usuário deve ter pelo menos 3 caracteres'),
    email: z.string().trim().min(1, 'Informe seu email').email('Informe um email válido'),
    password: z
      .string()
      .min(1, 'Informe uma senha')
      .min(8, 'A senha deve ter pelo menos 8 caracteres'),
  }),
)

const onSubmit = handleSubmit(async values => {
  await new Promise(resolve => setTimeout(resolve, 3_000))
  console.log(values)
})
</script>

<template>
  <main class="flex flex-1 flex-col items-center justify-center px-6 py-10">
    <AppCard class="w-full max-w-sm">
      <AppCardHeader>
        <h1
          class="text-center font-display text-display-lg-mobile font-semibold leading-none text-foreground md:text-headline-md"
        >
          Criar conta
        </h1>
      </AppCardHeader>

      <AppCardContent>
        <form
          class="flex flex-col gap-4"
          @submit="onSubmit"
        >
          <AppFieldSimple
            name="username"
            label="Nome de usuário"
            placeholder="seu_usuario"
            autocomplete="username"
          />
          <AppFieldSimple
            name="email"
            label="Email"
            type="email"
            placeholder="voce@exemplo.com"
            autocomplete="email"
          />
          <AppFieldSimple
            name="password"
            label="Senha"
          >
            <template #default="{ componentField }">
              <AppInput
                v-bind="componentField"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Mínimo de 8 caracteres"
                autocomplete="new-password"
                class="pr-10"
              />
            </template>
            <template #suffix>
              <AppButton
                type="button"
                variant="link"
                size="icon-sm"
                class="absolute inset-y-0 right-1 my-auto"
                :aria-label="showPassword ? 'Ocultar senha' : 'Mostrar senha'"
                @click="showPassword = !showPassword"
              >
                <Icon :name="showPassword ? 'ph:eye-slash-bold' : 'ph:eye-bold'" />
              </AppButton>
            </template>
          </AppFieldSimple>

          <AppButton
            type="submit"
            :disabled="isSubmitting"
          >
            Criar conta
            <AppSpinner v-if="isSubmitting" />
          </AppButton>
        </form>
      </AppCardContent>

      <div class="px-6">
        <AppSeparator />
      </div>

      <p class="px-6 text-center text-sm text-muted-foreground">
        Já possui uma conta?
        <NuxtLink
          to="/login"
          class="text-primary underline-offset-4 hover:underline"
        >
          Login
        </NuxtLink>
      </p>
    </AppCard>
  </main>
</template>
