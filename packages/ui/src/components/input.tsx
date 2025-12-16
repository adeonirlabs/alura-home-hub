import { Component, Event, type EventEmitter, Host, h, Prop } from '@stencil/core'
import { cn } from '../utils/cn'

@Component({
  tag: 'ui-input',
  styleUrl: 'input.css',
  shadow: true,
})
export class UiInput {
  @Prop({ mutable: true }) value?: string
  @Prop() type: 'text' | 'email' | 'password' | 'tel' | 'url' = 'text'
  @Prop() placeholder?: string
  @Prop() disabled: boolean = false
  @Prop() class: string
  @Prop() name?: string
  @Prop() inputId?: string

  @Event() uiInput: EventEmitter<string>
  @Event() uiChange: EventEmitter<string>
  @Event() uiBlur: EventEmitter<FocusEvent>

  private handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement
    this.value = target.value
    this.uiInput.emit(this.value)
  }

  private handleChange = (event: Event) => {
    const target = event.target as HTMLInputElement
    this.value = target.value
    this.uiChange.emit(this.value)
  }

  private handleBlur = (event: FocusEvent) => {
    this.uiBlur.emit(event)
  }

  render() {
    return (
      <Host>
        <input
          data-slot="input"
          id={this.inputId}
          type={this.type}
          name={this.name}
          value={this.value}
          placeholder={this.placeholder}
          disabled={this.disabled}
          onInput={this.handleInput}
          onChange={this.handleChange}
          onBlur={this.handleBlur}
          class={cn(
            'flex h-10 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 transition-shadow',
            'placeholder:text-zinc-500',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'file:border-0 file:bg-transparent file:font-medium file:text-sm',
            this.class,
          )}
        />
      </Host>
    )
  }
}
