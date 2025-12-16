import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-card-footer',
  styleUrl: 'footer.css',
  shadow: true,
})
export class UiCardFooter {
  @Prop() class?: string

  render() {
    return (
      <Host data-slot="card-footer" class={cn('flex items-center px-6', this.class)}>
        <slot />
      </Host>
    )
  }
}
