import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dropdown-separator',
  styleUrl: 'separator.css',
  shadow: true,
})
export class UiDropdownSeparator {
  @Prop() class: string

  render() {
    return <Host data-slot="dropdown-separator" role="separator" class={cn('my-1 h-px bg-zinc-200', this.class)} />
  }
}
