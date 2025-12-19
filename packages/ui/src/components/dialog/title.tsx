import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dialog-title',
  styleUrl: 'title.css',
  shadow: false,
})
export class UiDialogTitle {
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  render() {
    return (
      <Host
        {...this.attrs}
        class={cn('font-semibold text-lg leading-none tracking-tight', this.customClass)}
        data-slot="dialog-title"
      >
        <slot />
      </Host>
    )
  }
}
