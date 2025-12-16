import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dialog-header',
  styleUrl: 'header.css',
  shadow: true,
})
export class UiDialogHeader {
  @Prop() class: string

  render() {
    return (
      <Host data-slot="dialog-header" class={cn('flex flex-col gap-2 text-center sm:text-left', this.class)}>
        <slot />
      </Host>
    )
  }
}
