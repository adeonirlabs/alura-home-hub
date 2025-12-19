import { Component, Event, type EventEmitter, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dropdown-item',
  styleUrl: 'item.css',
  shadow: false,
})
export class UiDropdownItem {
  @Prop() disabled: boolean = false
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  @Event() uiSelect: EventEmitter<void>

  private handleClick = () => {
    if (!this.disabled) {
      this.uiSelect.emit()
    }
  }

  private handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      this.handleClick()
    }
  }

  render() {
    return (
      <Host>
        <div
          {...this.attrs}
          class={cn(
            'flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none transition-colors',
            this.disabled && 'pointer-events-none opacity-50',
            this.customClass,
          )}
          data-disabled={this.disabled ? '' : undefined}
          data-slot="dropdown-item"
          onClick={this.handleClick}
          onKeyDown={this.handleKeydown}
          role="menuitem"
          tabIndex={this.disabled ? -1 : 0}
        >
          <slot />
        </div>
      </Host>
    )
  }
}
