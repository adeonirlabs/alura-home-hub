import { Component, Event, type EventEmitter, Host, h, Prop } from '@stencil/core'
import Check from 'lucide-static/icons/check.svg'
import Minus from 'lucide-static/icons/minus.svg'
import { cn } from '../utils/cn'

export type CheckboxState = 'checked' | 'unchecked' | 'indeterminate'

@Component({
  tag: 'ui-checkbox',
  styleUrl: 'checkbox.css',
  shadow: false,
})
export class UiCheckbox {
  @Prop({ mutable: true }) checked: boolean = false
  @Prop() disabled: boolean = false
  @Prop() indeterminate: boolean = false
  @Prop() elementId?: string
  @Prop() name?: string
  @Prop() value?: string
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  @Event() uiChange: EventEmitter<boolean>

  private getState(): CheckboxState {
    if (this.indeterminate) return 'indeterminate'
    return this.checked ? 'checked' : 'unchecked'
  }

  private handleClick = () => {
    if (this.disabled) return
    this.checked = !this.checked
    this.uiChange.emit(this.checked)
  }

  private handleKeyDown = (event: KeyboardEvent) => {
    if (this.disabled) return
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      this.handleClick()
    }
  }

  render() {
    const state = this.getState()
    const isChecked = state === 'checked'
    const isIndeterminate = state === 'indeterminate'

    return (
      <Host>
        {/* biome-ignore lint/a11y/useSemanticElements: using button with role="checkbox" for custom styling like reka-ui/radix-ui */}
        <button
          {...this.attrs}
          aria-checked={isIndeterminate ? 'mixed' : isChecked}
          aria-disabled={this.disabled}
          class={cn(
            'peer inline-flex size-4 shrink-0 items-center justify-center rounded border border-zinc-300 shadow-sm transition-all',
            this.customClass,
          )}
          data-disabled={this.disabled ? '' : undefined}
          data-slot="checkbox"
          data-state={state}
          disabled={this.disabled}
          id={this.elementId}
          onClick={this.handleClick}
          onKeyDown={this.handleKeyDown}
          role="checkbox"
          type="button"
        >
          {isChecked && <span class="size-3" innerHTML={Check} />}
          {isIndeterminate && <span class="size-3" innerHTML={Minus} />}
        </button>
        {this.name && <input name={this.name} type="hidden" value={this.checked ? this.value || 'on' : ''} />}
      </Host>
    )
  }
}
