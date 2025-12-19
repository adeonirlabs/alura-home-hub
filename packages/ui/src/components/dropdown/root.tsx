import { Component, Element, Event, type EventEmitter, Host, h, Method, Prop, State, Watch } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dropdown',
  styleUrl: 'root.css',
  shadow: false,
})
export class UiDropdown {
  @Element() el: HTMLElement

  @State() isOpen: boolean = false

  @Prop() align: 'start' | 'end' = 'start'
  @Prop() side: 'top' | 'bottom' | 'left' | 'right' = 'bottom'
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  @Event() openChange: EventEmitter<boolean>

  @Method()
  async open() {
    this.isOpen = true
    this.openChange.emit(true)
  }

  @Method()
  async close() {
    this.isOpen = false
    this.openChange.emit(false)
  }

  @Method()
  async toggle() {
    this.isOpen = !this.isOpen
    this.openChange.emit(this.isOpen)
  }

  @Watch('isOpen')
  handleOpenChange(newValue: boolean) {
    if (newValue) {
      setTimeout(() => {
        window.addEventListener('click', this.handleClickOutside)
        window.addEventListener('keydown', this.handleKeydown)
      }, 0)
    } else {
      window.removeEventListener('click', this.handleClickOutside)
      window.removeEventListener('keydown', this.handleKeydown)
    }
  }

  handleClickOutside = (event: MouseEvent) => {
    if (this.isOpen && !this.el.contains(event.target as Node)) {
      this.close()
    }
  }

  handleKeydown = (event: KeyboardEvent) => {
    if (this.isOpen && event.key === 'Escape') {
      this.close()
    }
  }

  connectedCallback() {
    this.el.addEventListener('uiSelect', this.handleItemSelect)
  }

  disconnectedCallback() {
    window.removeEventListener('click', this.handleClickOutside)
    window.removeEventListener('keydown', this.handleKeydown)
    this.el.removeEventListener('uiSelect', this.handleItemSelect)
  }

  private handleItemSelect = () => {
    this.close()
  }

  private handleTriggerClick = (event: MouseEvent) => {
    event.stopPropagation()
    this.toggle()
  }

  private handleTriggerKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      this.toggle()
    }
  }

  private getPositionClasses(): string {
    const positions = {
      top: 'bottom-full mb-2',
      bottom: 'top-full mt-2',
      left: 'right-full mr-2',
      right: 'left-full ml-2',
    }

    const alignClasses = {
      top: this.align === 'end' ? 'right-0' : 'left-0',
      bottom: this.align === 'end' ? 'right-0' : 'left-0',
      left: this.align === 'end' ? 'bottom-0' : 'top-0',
      right: this.align === 'end' ? 'bottom-0' : 'top-0',
    }

    return cn(positions[this.side], alignClasses[this.side])
  }

  render() {
    return (
      <Host class={cn('relative inline-block', this.customClass)} data-slot="dropdown">
        <button
          {...this.attrs}
          aria-expanded={this.isOpen ? 'true' : 'false'}
          aria-haspopup="menu"
          class="w-full appearance-none border-none bg-transparent p-0"
          data-slot="dropdown-trigger"
          onClick={this.handleTriggerClick}
          onKeyDown={this.handleTriggerKeydown}
          type="button"
        >
          <slot name="trigger" />
        </button>

        <div
          class={cn(
            'absolute z-50 min-w-56 rounded-lg border border-zinc-200 bg-white p-1 shadow-lg',
            this.getPositionClasses(),
            !this.isOpen && 'hidden',
          )}
          data-slot="dropdown-content"
        >
          <slot name="content" />
        </div>
      </Host>
    )
  }
}
