import { Component, Event, type EventEmitter, Host, h, Prop } from '@stencil/core'
import { cn } from '../utils/cn'

@Component({
  tag: 'ui-button',
  styleUrl: 'button.css',
  shadow: true,
})
export class UiButton {
  @Prop() variant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'primary'
  @Prop() size: 'sm' | 'md' | 'lg' = 'md'
  @Prop() disabled: boolean = false
  @Prop() loading: boolean = false
  @Prop() class: string
  @Prop() type: 'button' | 'submit' | 'reset' = 'button'

  @Event() uiClick: EventEmitter<MouseEvent>

  private handleClick = (event: MouseEvent) => {
    if (!this.disabled && !this.loading) {
      this.uiClick.emit(event)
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
          data-slot="button"
          data-variant={this.variant}
          type={this.type}
          disabled={this.disabled || this.loading}
          onClick={this.handleClick}
          class={cn(
            'inline-flex cursor-pointer items-center justify-center rounded-md font-medium shadow-sm transition-all',
            this.getVariantClasses(),
            this.getSizeClasses(),
            this.class,
          )}
        >
          {this.loading && <span class="mr-2">Loading...</span>}
          <slot />
        </button>
      </Host>
    )
  }
}
