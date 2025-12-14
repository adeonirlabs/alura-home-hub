<script setup lang="ts">
import { ref } from 'vue'
import { navigateToUrl } from 'single-spa'
import { z } from 'zod'
import { Button, Checkbox, Input, Label, Link } from './ui'

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const errors = ref<{ email?: string; password?: string }>({})

const user = {
  email: 'me@home-hub.com',
  password: '123456',
}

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

  if (email.value === user.email && password.value === user.password) {
    navigateToUrl('/dashboard')
  } else {
    alert('Invalid credentials')
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div class="space-y-2">
      <Label for="email">Email</Label>
      <Input
        id="email"
        v-model="email"
        type="email"
        placeholder="you@example.com"
        autocomplete="email"
        :class="{ 'border-red-500': errors.email }"
      />
      <p v-if="errors.email" class="-mt-1 text-xs text-red-500">{{ errors.email }}</p>
    </div>

    <div class="space-y-2">
      <Label for="password">Password</Label>
      <Input
        id="password"
        v-model="password"
        type="password"
        placeholder="Enter your password"
        autocomplete="current-password"
        :class="{ 'border-red-500': errors.password }"
      />
      <p v-if="errors.password" class="-mt-1 text-xs text-red-500">{{ errors.password }}</p>
    </div>

    <div class="flex items-center justify-between">
      <div class="flex items-center space-x-2">
        <Checkbox id="remember" v-model="rememberMe" />
        <Label for="remember">Remember me</Label>
      </div>

      <Link href="/forgot-password" class="text-sm">Forgot password?</Link>
    </div>

    <Button type="submit">Sign in</Button>

    <p class="text-center text-sm">
      Don't have an account?
      <Link href="#" @click.prevent="$emit('switch')">Sign up</Link>
    </p>
  </form>
</template>
