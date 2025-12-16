import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-card',
  styleUrl: 'root.css',
  shadow: true,
})
export class UiCard {
  @Prop() class?: string

  render() {
    return (
      <Host
        data-slot="card"
        class={cn(
          'flex flex-col gap-6 rounded-xl border border-zinc-200 bg-white py-6 text-zinc-900 shadow-lg shadow-zinc-500/5',
          this.class,
        )}
      >
        <slot />
      </Host>
    )
  }
}
