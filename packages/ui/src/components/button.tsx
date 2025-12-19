import { Component, Element, Host, h, Prop } from '@stencil/core'
import LoaderCircle from 'lucide-static/icons/loader-circle.svg'
import { cn } from '../utils/cn'

@Component({
  tag: 'ui-button',
  styleUrl: 'button.css',
  shadow: false,
})
export class UiButton {
  @Element() el: HTMLElement

  @Prop() disabled: boolean = false
  @Prop() loading: boolean = false
  @Prop() size: 'sm' | 'md' | 'lg' = 'md'
  @Prop() type: 'button' | 'submit' | 'reset' = 'button'
  @Prop() variant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'primary'
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  private handleClick = () => {
    if (this.disabled || this.loading) return

    const form = this.el.closest('form')
    if (!form) return

    if (this.type === 'submit') {
      form.requestSubmit()
    } else if (this.type === 'reset') {
      form.reset()
    }
  }

  private getVariantClasses(): string {
    const variants = {
      primary: 'bg-indigo-500 text-white',
      secondary: 'bg-zinc-200 text-zinc-900',
      outline: 'border border-indigo-500 text-indigo-500',
      ghost: 'text-indigo-500',
    }
    return variants[this.variant]
  }

  private getSizeClasses(): string {
    const sizes = {
      sm: 'h-8 px-3 py-1 text-xs',
      md: 'h-10 px-4 py-2 text-sm',
      lg: 'h-12 px-6 py-3 text-base',
    }
    return sizes[this.size]
  }

  render() {
    return (
      <Host>
        <button
          {...this.attrs}
          aria-busy={this.loading}
          aria-live={this.loading ? 'polite' : undefined}
          class={cn(
            'inline-flex cursor-pointer items-center justify-center rounded-md font-medium shadow-sm transition-all',
            this.getVariantClasses(),
            this.getSizeClasses(),
            this.customClass,
          )}
          data-slot="button"
          data-variant={this.variant}
          disabled={this.disabled || this.loading}
          onClick={this.handleClick}
          type={this.type}
        >
          {this.loading && <span class="mr-2 animate-spin" innerHTML={LoaderCircle} />}
          <slot />
        </button>
      </Host>
    )
  }
}
