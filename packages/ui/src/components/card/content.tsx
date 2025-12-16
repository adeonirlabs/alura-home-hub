import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-card-content',
  styleUrl: 'content.css',
  shadow: true,
})
export class UiCardContent {
  @Prop() class?: string

  render() {
    return (
      <Host data-slot="card-content" class={cn('px-6', this.class)}>
        <slot />
      </Host>
    )
  }
}
