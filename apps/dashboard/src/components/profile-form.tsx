import { UiButton, UiInput, UiLabel, UiTextarea } from '@home-hub/ui-react'
import { authStore, toast } from '@home-hub/utils'
import { useCallback, useMemo, useState } from 'react'
import { z } from 'zod'
import { useUser } from '~/hooks/use-auth'
import { useNavigation } from '~/hooks/use-navigation'

const profileSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  bio: z.string().optional(),
  phone: z
    .union([z.string().regex(/^\+?55\s?\d{2}\s?\d{4,5}-?\d{4}$/, 'Invalid phone format'), z.literal('')])
    .optional(),
  avatar: z.union([z.string().url('Avatar must be a valid URL'), z.literal('')]).optional(),
})

type ProfileFormData = z.infer<typeof profileSchema>

type FormErrors = Partial<Record<keyof ProfileFormData, string>>

export function ProfileForm() {
  const user = useUser()
  const { goToDashboard } = useNavigation()

  const initialData = useMemo<ProfileFormData>(
    () => ({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      bio: user?.bio || '',
      phone: user?.phone || '',
      avatar: user?.avatar || '',
    }),
    [user?.avatar, user?.bio, user?.firstName, user?.lastName, user?.phone],
  )

  const [formData, setFormData] = useState<ProfileFormData>(initialData)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = useCallback(
    (field: keyof ProfileFormData) => (value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }))
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    },
    [],
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    if (!user) return

    const result = profileSchema.safeParse(formData)

    if (!result.success) {
      const fieldErrors: FormErrors = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ProfileFormData
        fieldErrors[field] = issue.message
      }
      setErrors(fieldErrors)
      return
    }

    setIsSubmitting(true)

    const updates = {
      firstName: result.data.firstName,
      lastName: result.data.lastName,
      bio: result.data.bio || '',
      phone: result.data.phone || '',
      avatar: result.data.avatar || '',
    }

    authStore.getState().updateProfile(updates)
    toast.success('Profile updated successfully!')
    goToDashboard()
  }

  return (
    <form className="flex max-w-3xl flex-col gap-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <UiLabel htmlFor="firstName">First Name</UiLabel>
          <UiInput
            customClass={errors.firstName ? 'border-red-500' : ''}
            elementId="firstName"
            onUiInput={(e) => handleChange('firstName')(e.detail)}
            placeholder="Enter your first name"
            type="text"
            value={formData.firstName}
          />
          {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <UiLabel htmlFor="lastName">Last Name</UiLabel>
          <UiInput
            customClass={errors.lastName ? 'border-red-500' : ''}
            elementId="lastName"
            onUiInput={(e) => handleChange('lastName')(e.detail)}
            placeholder="Enter your last name"
            type="text"
            value={formData.lastName}
          />
          {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <UiLabel htmlFor="phone">Phone</UiLabel>
        <UiInput
          customClass={errors.phone ? 'border-red-500' : ''}
          elementId="phone"
          onUiInput={(e) => handleChange('phone')(e.detail)}
          placeholder="+55 47 99999-9999"
          type="tel"
          value={formData.phone}
        />
        {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <UiLabel htmlFor="bio">Bio</UiLabel>
        <UiTextarea
          customClass={errors.bio ? 'border-red-500' : ''}
          elementId="bio"
          onUiInput={(e) => handleChange('bio')(e.detail)}
          placeholder="Tell us about yourself"
          rows={4}
          value={formData.bio}
        />
        {errors.bio && <p className="text-red-500 text-sm">{errors.bio}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <UiLabel htmlFor="avatar">Avatar URL</UiLabel>
        <div className="flex items-start gap-3">
          <div className="flex flex-1 flex-col gap-2">
            <UiInput
              customClass={errors.avatar ? 'border-red-500' : ''}
              elementId="avatar"
              onUiInput={(e) => handleChange('avatar')(e.detail)}
              placeholder="https://example.com/avatar.png"
              type="url"
              value={formData.avatar}
            />
            {errors.avatar && <p className="text-red-500 text-sm">{errors.avatar}</p>}
          </div>
          {formData.avatar && !errors.avatar && (
            <img
              alt="Avatar preview"
              className="size-10 shrink-0 rounded-md border border-zinc-300 object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
              src={formData.avatar}
            />
          )}
        </div>
      </div>

      <div className="flex justify-between gap-3">
        <UiButton customClass="w-44" onClick={goToDashboard} type="button" variant="secondary">
          Cancel
        </UiButton>
        <UiButton customClass="w-44" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Saving...' : 'Save Changes'}
        </UiButton>
      </div>
    </form>
  )
}
