import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../utils/cn'

@Component({
  tag: 'ui-label',
  styleUrl: 'label.css',
  shadow: true,
})
export class UiLabel {
  @Prop() htmlFor?: string
  @Prop() class: string

  render() {
    return (
      <Host>
        <label
          data-slot="label"
          htmlFor={this.htmlFor}
          class={cn(
            'font-medium text-sm text-zinc-700 leading-none',
            'peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
            this.class,
          )}
        >
          <slot />
        </label>
      </Host>
    )
  }
}
