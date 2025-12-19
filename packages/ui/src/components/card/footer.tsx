import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-card-footer',
  styleUrl: 'footer.css',
  shadow: false,
})
export class UiCardFooter {
  @Prop() customClass?: string
  @Prop() attrs?: Record<string, unknown>

  render() {
    return (
      <Host {...this.attrs} class={cn('flex items-center px-6', this.customClass)} data-slot="card-footer">
        <slot />
      </Host>
    )
  }
}
