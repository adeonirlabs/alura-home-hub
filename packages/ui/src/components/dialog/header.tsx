import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dialog-header',
  styleUrl: 'header.css',
  shadow: false,
})
export class UiDialogHeader {
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  render() {
    return (
      <Host
        {...this.attrs}
        class={cn('flex flex-col gap-2 text-center sm:text-left', this.customClass)}
        data-slot="dialog-header"
      >
        <slot />
      </Host>
    )
  }
}
