import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dialog-title',
  styleUrl: 'title.css',
  shadow: true,
})
export class UiDialogTitle {
  @Prop() class: string

  render() {
    return (
      <Host data-slot="dialog-title" class={cn('font-semibold text-lg leading-none tracking-tight', this.class)}>
        <slot />
      </Host>
    )
  }
}
