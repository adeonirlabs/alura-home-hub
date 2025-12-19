<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { authStore, toast } from '@home-hub/utils'
import { UiButton, UiCheckbox, UiInput, UiLabel, UiLink } from '@home-hub/ui-vue'

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const errors = ref<{ email?: string; password?: string }>({})

const schema = z.object({
  email: z.email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

function handleSubmit() {
  const result = schema.safeParse({ email: email.value, password: password.value })

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors
    errors.value = {
      email: fieldErrors.email?.[0],
      password: fieldErrors.password?.[0],
    }
    return
  }

  errors.value = {}

  const success = authStore.getState().login(email.value, password.value)

  if (success) {
    toast.success('Welcome back!')
  } else {
    toast.error('Invalid credentials')
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
    <div class="flex flex-col gap-2">
      <UiLabel html-for="email">Email</UiLabel>
      <UiInput
        element-id="email"
        type="email"
        placeholder="you@example.com"
        @uiInput="email = $event.detail"
        :value="email"
        :custom-class="errors.email ? 'border-red-500' : ''"
      />
      <p v-if="errors.email" class="-mt-1 text-xs text-red-500">{{ errors.email }}</p>
    </div>

    <div class="flex flex-col gap-2">
      <UiLabel html-for="password">Password</UiLabel>
      <UiInput
        element-id="password"
        type="password"
        placeholder="Enter your password"
        @uiInput="password = $event.detail"
        :value="password"
        :custom-class="errors.password ? 'border-red-500' : ''"
      />
      <p v-if="errors.password" class="-mt-1 text-xs text-red-500">{{ errors.password }}</p>
    </div>

    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <UiCheckbox @uiChange="rememberMe = $event.detail" :checked="rememberMe" />
        <UiLabel>Remember me</UiLabel>
      </div>

      <UiLink href="/forgot-password" custom-class="text-sm">Forgot password?</UiLink>
    </div>

    <UiButton type="submit" custom-class="w-full">Sign in</UiButton>

    <p class="text-center text-sm">
      Don't have an account?
      <UiLink href="#" @click.prevent="$emit('switch')">Sign up</UiLink>
    </p>
  </form>
</template>
