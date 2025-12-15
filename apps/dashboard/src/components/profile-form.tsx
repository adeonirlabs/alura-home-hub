import { authStore, getUserHash } from '@home-hub/utils'
import { useCallback, useMemo, useState } from 'react'
import { navigateToUrl } from 'single-spa'
import { z } from 'zod'
import { Button, Input, Label, Textarea } from '~/components/ui'
import { useUser } from '~/hooks/use-auth'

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
    (field: keyof ProfileFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }))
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
      avatar: result.data.avatar ?? '',
    }

    authStore.getState().updateProfile(updates)
    navigateToUrl(`/dashboard/${getUserHash(user.id)}`)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            type="text"
            value={formData.firstName}
            onChange={handleChange('firstName')}
            placeholder="Enter your first name"
          />
          {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            type="text"
            value={formData.lastName}
            onChange={handleChange('lastName')}
            placeholder="Enter your last name"
          />
          {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange('phone')}
          placeholder="+55 47 99999-9999"
        />
        {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="bio">Bio</Label>
        <Textarea
          id="bio"
          value={formData.bio}
          onChange={handleChange('bio')}
          placeholder="Tell us about yourself"
          rows={4}
        />
        {errors.bio && <p className="text-red-500 text-sm">{errors.bio}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="avatar">Avatar URL</Label>
        <div className="flex items-start gap-3">
          <div className="flex-1 space-y-2">
            <Input
              id="avatar"
              type="url"
              value={formData.avatar}
              onChange={handleChange('avatar')}
              placeholder="https://example.com/avatar.png"
            />
            {errors.avatar && <p className="text-red-500 text-sm">{errors.avatar}</p>}
          </div>
          {formData.avatar && !errors.avatar && (
            <img
              src={formData.avatar}
              alt="Avatar preview"
              className="size-10 shrink-0 rounded-md border border-zinc-300 object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          )}
        </div>
      </div>

      <div className="flex justify-between gap-3">
        <Button
          type="button"
          onClick={() => user && navigateToUrl(`/dashboard/${getUserHash(user.id)}`)}
          className="w-44 bg-zinc-200 text-zinc-900 hover:bg-zinc-300"
        >
          Cancel
        </Button>
        <Button type="submit" className="w-44" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  )
}
