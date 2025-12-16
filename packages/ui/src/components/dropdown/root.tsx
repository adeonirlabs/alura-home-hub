import { Component, Element, Event, type EventEmitter, Host, h, Listen, Method, Prop, State } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dropdown',
  styleUrl: 'root.css',
  shadow: true,
})
export class UiDropdown {
  @Element() el: HTMLElement

  @State() isOpen: boolean = false

  @Prop() class: string
  @Prop() align: 'start' | 'end' = 'start'

  @Event() uiOpenChange: EventEmitter<boolean>

  @Method()
  async open() {
    this.isOpen = true
    this.uiOpenChange.emit(true)
  }

  @Method()
  async close() {
    this.isOpen = false
    this.uiOpenChange.emit(false)
  }

  @Method()
  async toggle() {
    this.isOpen = !this.isOpen
    this.uiOpenChange.emit(this.isOpen)
  }

  @Listen('click', { target: 'window' })
  handleClickOutside(event: MouseEvent) {
    if (this.isOpen && !this.el.contains(event.target as Node)) {
      this.close()
    }
  }

  @Listen('keydown', { target: 'window' })
  handleKeydown(event: KeyboardEvent) {
    if (this.isOpen && event.key === 'Escape') {
      this.close()
    }
  }

  private handleTriggerClick = () => {
    this.toggle()
  }

  private handleTriggerKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      this.toggle()
    }
  }

  render() {
    return (
      <Host data-slot="dropdown" class={cn('relative inline-block', this.class)}>
        <button
          data-slot="dropdown-trigger"
          type="button"
          onClick={this.handleTriggerClick}
          onKeyDown={this.handleTriggerKeydown}
          aria-expanded={this.isOpen ? 'true' : 'false'}
          aria-haspopup="menu"
          class="appearance-none border-none bg-transparent p-0"
        >
          <slot name="trigger" />
        </button>

        {this.isOpen && (
          <div
            data-slot="dropdown-content"
            class={cn(
              'absolute top-full z-50 mt-2 min-w-56 rounded-lg border border-zinc-200 bg-white p-1 shadow-lg',
              this.align === 'end' && 'right-0',
              this.align === 'start' && 'left-0',
            )}
          >
            <slot name="content" />
          </div>
        )}
      </Host>
    )
  }
}
