import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-card-header',
  styleUrl: 'header.css',
  shadow: false,
})
export class UiCardHeader {
  @Prop() customClass?: string
  @Prop() attrs?: Record<string, unknown>

  render() {
    return (
      <Host {...this.attrs} class={cn('flex flex-col gap-2 px-6', this.customClass)} data-slot="card-header">
        <slot />
      </Host>
    )
  }
}
