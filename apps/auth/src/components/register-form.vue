<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { authStore, toast } from '@home-hub/utils'
import { UiButton, UiInput, UiLabel, UiLink } from '@home-hub/ui-vue'

const username = ref('')
const email = ref('')
const password = ref('')
const errors = ref<{ username?: string; email?: string; password?: string }>({})

const schema = z.object({
  username: z.string().min(2, 'Username must be at least 2 characters'),
  email: z.email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

function handleSubmit() {
  const result = schema.safeParse({
    username: username.value,
    email: email.value,
    password: password.value,
  })

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors
    errors.value = {
      username: fieldErrors.username?.[0],
      email: fieldErrors.email?.[0],
      password: fieldErrors.password?.[0],
    }
    return
  }

  errors.value = {}

  const success = authStore.getState().register({
    id: crypto.randomUUID(),
    username: username.value,
    email: email.value,
    password: password.value,
    avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(username.value)}`,
  })

  if (success) {
    toast.success('Account created successfully!')
  } else {
    toast.error('Email already registered')
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div class="space-y-2">
      <UiLabel html-for="username">Username</UiLabel>
      <UiInput
        input-id="username"
        :value="username"
        @ui-input="username = $event.detail"
        type="text"
        placeholder="johndoe"
        :class="errors.username ? 'border-red-500' : ''"
      />
      <p v-if="errors.username" class="-mt-1 text-xs text-red-500">{{ errors.username }}</p>
    </div>

    <div class="space-y-2">
      <UiLabel html-for="email">Email</UiLabel>
      <UiInput
        input-id="email"
        :value="email"
        @ui-input="email = $event.detail"
        type="email"
        placeholder="you@example.com"
        :class="errors.email ? 'border-red-500' : ''"
      />
      <p v-if="errors.email" class="-mt-1 text-xs text-red-500">{{ errors.email }}</p>
    </div>

    <div class="space-y-2">
      <UiLabel html-for="password">Password</UiLabel>
      <UiInput
        input-id="password"
        :value="password"
        @ui-input="password = $event.detail"
        type="password"
        placeholder="Create a password"
        :class="errors.password ? 'border-red-500' : ''"
      />
      <p v-if="errors.password" class="-mt-1 text-xs text-red-500">{{ errors.password }}</p>
    </div>

    <UiButton type="submit" class="w-full">Create account</UiButton>

    <p class="text-center text-sm">
      Already have an account?
      <UiLink href="#" @click.prevent="$emit('switch')">Sign in</UiLink>
    </p>
  </form>
</template>
