import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dialog-footer',
  styleUrl: 'footer.css',
  shadow: false,
})
export class UiDialogFooter {
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  render() {
    return (
      <Host
        {...this.attrs}
        class={cn('flex flex-col-reverse sm:flex-row sm:justify-end sm:gap-2', this.customClass)}
        data-slot="dialog-footer"
      >
        <slot />
      </Host>
    )
  }
}
