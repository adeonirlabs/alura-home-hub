<script setup lang="ts">
import { ref } from 'vue'
import { UiCard, UiCardContent, UiCardHeader } from '@home-hub/ui-vue'
import LoginForm from '~/components/login-form.vue'
import RegisterForm from '~/components/register-form.vue'

const view = ref<'login' | 'register'>('login')

function toggleView() {
  view.value = view.value === 'login' ? 'register' : 'login'
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center p-8">
    <UiCard custom-class="w-full max-w-lg">
      <UiCardHeader>
        <div data-slot="card-title" class="flex flex-col gap-4 font-semibold leading-none">
          <div class="inline-flex">
            <span class="font-bold text-3xl">Home</span>
            <span class="font-light text-indigo-500 text-3xl">Hub</span>
          </div>
          <span>{{ view === 'login' ? 'Sign in to your account' : 'Create your account' }}</span>
        </div>
      </UiCardHeader>
      <UiCardContent>
        <LoginForm v-if="view === 'login'" @switch="toggleView" />
        <RegisterForm v-else @switch="toggleView" />
      </UiCardContent>
    </UiCard>
  </div>
</template>
