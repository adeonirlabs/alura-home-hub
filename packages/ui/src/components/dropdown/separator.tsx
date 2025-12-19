import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dropdown-separator',
  styleUrl: 'separator.css',
  shadow: false,
})
export class UiDropdownSeparator {
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  render() {
    return (
      <Host
        {...this.attrs}
        class={cn('my-1 h-px bg-zinc-200', this.customClass)}
        data-slot="dropdown-separator"
        role="separator"
      />
    )
  }
}
