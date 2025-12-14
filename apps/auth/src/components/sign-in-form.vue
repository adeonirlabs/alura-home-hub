<script setup lang="ts">
import { ref } from 'vue'
import { navigateToUrl } from 'single-spa'
import { Button, Checkbox, Input, Label, Link } from './ui'

const email = ref('')
const password = ref('')
const rememberMe = ref(false)

const user = {
  email: 'me@home-hub.com',
  password: '123456',
}

function handleSubmit() {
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
      <Input id="email" v-model="email" type="email" placeholder="you@example.com" required autocomplete="email" />
    </div>

    <div class="space-y-2">
      <Label for="password">Password</Label>
      <Input
        id="password"
        v-model="password"
        type="password"
        placeholder="Enter your password"
        required
        autocomplete="current-password"
      />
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
      <Link href="/signup">Sign up</Link>
    </p>
  </form>
</template>
