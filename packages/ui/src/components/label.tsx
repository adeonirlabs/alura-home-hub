import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../utils/cn'

@Component({
  tag: 'ui-label',
  styleUrl: 'label.css',
  shadow: false,
})
export class UiLabel {
  @Prop() htmlFor?: string
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  render() {
    return (
      <Host>
        <label
          {...this.attrs}
          class={cn('font-medium text-sm text-zinc-700 leading-none', this.customClass)}
          data-slot="label"
          htmlFor={this.htmlFor}
        >
          <slot />
        </label>
      </Host>
    )
  }
}
