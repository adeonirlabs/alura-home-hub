import { Component, Host, h, Prop } from '@stencil/core'
import { cn } from '../utils/cn'

@Component({
  tag: 'ui-link',
  styleUrl: 'link.css',
  shadow: true,
})
export class UiLink {
  @Prop() href?: string
  @Prop() target?: '_blank' | '_self' | '_parent' | '_top' = '_self'
  @Prop() class: string

  render() {
    return (
      <Host>
        <a
          data-slot="link"
          href={this.href}
          target={this.target}
          rel={this.target === '_blank' ? 'noopener noreferrer' : undefined}
          class={cn('rounded font-medium text-zinc-900 underline-offset-4 transition-shadow', this.class)}
        >
          <slot />
        </a>
      </Host>
    )
  }
}
