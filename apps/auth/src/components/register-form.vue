<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { authStore, toast } from '@home-hub/utils'
import { Button, Input, Label, Link } from './ui'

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
      <Label for="username">Username</Label>
      <Input
        id="username"
        v-model="username"
        type="text"
        placeholder="johndoe"
        autocomplete="username"
        :class="{ 'border-red-500': errors.username }"
      />
      <p v-if="errors.username" class="-mt-1 text-xs text-red-500">{{ errors.username }}</p>
    </div>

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
        placeholder="Create a password"
        autocomplete="new-password"
        :class="{ 'border-red-500': errors.password }"
      />
      <p v-if="errors.password" class="-mt-1 text-xs text-red-500">{{ errors.password }}</p>
    </div>

    <Button type="submit">Create account</Button>

    <p class="text-center text-sm">
      Already have an account?
      <Link href="#" @click.prevent="$emit('switch')">Sign in</Link>
    </p>
  </form>
</template>
