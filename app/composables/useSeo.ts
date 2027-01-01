interface UseSeoOptions {
  title: string
  description: string
  type?: 'website' | 'article'
  image?: string
  canonical?: string
  noindex?: boolean
}

export function useSeo({
  title,
  description,
  type = 'website',
  image,
  canonical,
  noindex = false,
}: UseSeoOptions) {
  const route = useRoute()
  const baseUrl = useRequestURL()
  const canonicalUrl = new URL(canonical ?? route.path, baseUrl).toString()
  const imageUrl = image ? new URL(image, baseUrl).toString() : undefined

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: type,
    ogUrl: canonicalUrl,
    ogImage: imageUrl,
    twitterTitle: title,
    twitterDescription: description,
    ...(image ? { twitterCard: 'summary_large_image' as const } : {}),
    ...(noindex ? { robots: 'noindex, nofollow' } : {}),
  })

  useHead({
    link: [{ rel: 'canonical', href: canonicalUrl }],
  })
}
