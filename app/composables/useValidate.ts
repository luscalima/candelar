import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { z, type ZodSchema } from 'zod'

export function useValidate(builder: (zod: typeof z) => ZodSchema) {
  const schema = builder(z)
  const validationSchema = toTypedSchema(schema)
  const { handleSubmit, isSubmitting } = useForm({ validationSchema })

  return {
    handleSubmit,
    isSubmitting,
  }
}
