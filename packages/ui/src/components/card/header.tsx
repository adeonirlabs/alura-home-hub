import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-card-header',
  styleUrl: 'header.css',
  shadow: true,
})
export class UiCardHeader {
  @Prop() class?: string

  render() {
    return (
      <Host class={cn('flex flex-col gap-2 px-6', this.class)}>
        <slot />
      </Host>
    )
  }
}
