<script setup lang="ts">
import { ref } from 'vue'
import { navigateToUrl } from 'single-spa'
import { z } from 'zod'
import { Button, Input, Label, Link } from './ui'

const name = ref('')
const email = ref('')
const password = ref('')
const errors = ref<{ name?: string; email?: string; password?: string }>({})

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

function handleSubmit() {
  const result = schema.safeParse({
    name: name.value,
    email: email.value,
    password: password.value,
  })

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors
    errors.value = {
      name: fieldErrors.name?.[0],
      email: fieldErrors.email?.[0],
      password: fieldErrors.password?.[0],
    }
    return
  }

  errors.value = {}
  navigateToUrl('/dashboard')
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div class="space-y-2">
      <Label for="name">Name</Label>
      <Input
        id="name"
        v-model="name"
        type="text"
        placeholder="John Doe"
        autocomplete="name"
        :class="{ 'border-red-500': errors.name }"
      />
      <p v-if="errors.name" class="-mt-1 text-xs text-red-500">{{ errors.name }}</p>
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
