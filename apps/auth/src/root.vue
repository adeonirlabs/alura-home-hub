<script setup lang="ts">
import { Card } from '~/components/ui'
import SignInForm from '~/components/sign-in-form.vue'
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
            <span>Sign in to your account</span>
          </div>
        </Card.Title>
      </Card.Header>
      <Card.Content>
        <SignInForm />
      </Card.Content>
    </Card.Root>
  </div>
</template>
