import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dialog-footer',
  styleUrl: 'footer.css',
  shadow: true,
})
export class UiDialogFooter {
  @Prop() class: string

  render() {
    return (
      <Host
        data-slot="dialog-footer"
        class={cn('flex flex-col-reverse sm:flex-row sm:justify-end sm:gap-2', this.class)}
      >
        <slot />
      </Host>
    )
  }
}
