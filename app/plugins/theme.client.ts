export default defineNuxtPlugin(nuxtApp => {
  const { initializeTheme } = useTheme()

  nuxtApp.hook('app:mounted', () => {
    initializeTheme()
  })
})
