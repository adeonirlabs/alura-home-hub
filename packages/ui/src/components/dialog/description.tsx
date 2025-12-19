import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dialog-description',
  styleUrl: 'description.css',
  shadow: false,
})
export class UiDialogDescription {
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  render() {
    return (
      <Host {...this.attrs} class={cn('text-sm text-zinc-500', this.customClass)} data-slot="dialog-description">
        <slot />
      </Host>
    )
  }
}
