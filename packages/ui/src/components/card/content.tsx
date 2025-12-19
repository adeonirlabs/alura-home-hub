import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-card-content',
  styleUrl: 'content.css',
  shadow: false,
})
export class UiCardContent {
  @Prop() customClass?: string
  @Prop() attrs?: Record<string, unknown>

  render() {
    return (
      <Host {...this.attrs} class={cn('px-6', this.customClass)} data-slot="card-content">
        <slot />
      </Host>
    )
  }
}
