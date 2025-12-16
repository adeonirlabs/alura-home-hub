import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dialog-description',
  styleUrl: 'description.css',
  shadow: true,
})
export class UiDialogDescription {
  @Prop() class: string

  render() {
    return (
      <Host data-slot="dialog-description" class={cn('text-sm text-zinc-500', this.class)}>
        <slot />
      </Host>
    )
  }
}
