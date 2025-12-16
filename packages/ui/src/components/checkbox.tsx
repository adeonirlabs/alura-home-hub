import { Component, Event, type EventEmitter, Host, h, Prop } from '@stencil/core'
import Check from 'lucide-static/icons/check.svg?raw'
import Minus from 'lucide-static/icons/minus.svg?raw'
import { cn } from '../utils/cn'

export type CheckboxState = 'checked' | 'unchecked' | 'indeterminate'

@Component({
  tag: 'ui-checkbox',
  styleUrl: 'checkbox.css',
  shadow: true,
})
export class UiCheckbox {
  @Prop({ mutable: true }) checked: boolean = false
  @Prop() indeterminate: boolean = false
  @Prop() disabled: boolean = false
  @Prop() class: string
  @Prop() name?: string
  @Prop() value?: string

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
          data-slot="checkbox"
          type="button"
          role="checkbox"
          aria-checked={isIndeterminate ? 'mixed' : isChecked}
          aria-disabled={this.disabled}
          data-state={state}
          data-disabled={this.disabled ? '' : undefined}
          disabled={this.disabled}
          onClick={this.handleClick}
          onKeyDown={this.handleKeyDown}
          class={cn(
            'peer inline-flex size-4 shrink-0 items-center justify-center rounded border border-zinc-300 shadow-sm transition-shadow',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'data-[state=checked]:border-indigo-500 data-[state=checked]:bg-indigo-500 data-[state=checked]:text-white',
            'data-[state=indeterminate]:border-indigo-500 data-[state=indeterminate]:bg-indigo-500 data-[state=indeterminate]:text-white',
            this.class,
          )}
        >
          {isChecked && <span class="size-3 [&>svg]:size-full [&>svg]:stroke-3" innerHTML={Check} />}
          {isIndeterminate && <span class="size-3 [&>svg]:size-full [&>svg]:stroke-3" innerHTML={Minus} />}
        </button>
        {this.name && <input type="hidden" name={this.name} value={this.checked ? this.value || 'on' : ''} />}
      </Host>
    )
  }
}
