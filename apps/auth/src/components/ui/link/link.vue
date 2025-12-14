<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '~/lib/utils'

defineProps<{
  href: string
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <a
    :href="href"
    data-slot="link"
    :class="
      cn(
        'rounded font-medium text-zinc-900 underline-offset-4 outline-none transition-shadow hover:underline focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:ring-offset-2',
        $props.class,
      )
    "
  >
    <slot />
  </a>
</template>
