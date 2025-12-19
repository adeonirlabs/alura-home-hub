import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../utils/cn'

@Component({
  tag: 'ui-link',
  styleUrl: 'link.css',
  shadow: false,
})
export class UiLink {
  @Prop() href?: string
  @Prop() target?: '_blank' | '_self' | '_parent' | '_top' = '_self'
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  render() {
    return (
      <Host>
        <a
          {...this.attrs}
          class={cn('rounded font-medium text-zinc-900 underline-offset-4 transition-shadow', this.customClass)}
          data-slot="link"
          href={this.href}
          rel={this.target === '_blank' ? 'noopener noreferrer' : undefined}
          target={this.target}
        >
          <slot />
        </a>
      </Host>
    )
  }
}
