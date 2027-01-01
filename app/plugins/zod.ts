import { z } from 'zod'

export default defineNuxtPlugin(() => {
  z.setErrorMap((issue, ctx) => {
    if (issue.code === 'invalid_type' && issue.received === 'undefined') {
      return {
        message: 'Campo obrigatório',
      }
    }

    return {
      message: ctx.defaultError,
    }
  })
})
