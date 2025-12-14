<script setup lang="ts">
import { ref } from 'vue'
import { Card } from '~/components/ui'
import LoginForm from '~/components/login-form.vue'
import RegisterForm from '~/components/register-form.vue'

const view = ref<'login' | 'register'>('login')

function toggleView() {
  view.value = view.value === 'login' ? 'register' : 'login'
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center p-8">
    <Card.Root class="w-full max-w-lg">
      <Card.Header>
        <Card.Title>
          <div class="flex flex-col gap-4">
            <div class="inline-flex">
              <span class="font-bold text-3xl">Home</span>
              <span class="font-light text-indigo-500 text-3xl">Hub</span>
            </div>
            <span>{{ view === 'login' ? 'Sign in to your account' : 'Create your account' }}</span>
          </div>
        </Card.Title>
      </Card.Header>
      <Card.Content>
        <LoginForm v-if="view === 'login'" @switch="toggleView" />
        <RegisterForm v-else @switch="toggleView" />
      </Card.Content>
    </Card.Root>
  </div>
</template>
