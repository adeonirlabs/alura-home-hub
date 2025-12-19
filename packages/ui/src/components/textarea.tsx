import { Component, Event, type EventEmitter, Host, h, Prop } from '@stencil/core'
import { cn } from '../utils/cn'

@Component({
  tag: 'ui-textarea',
  styleUrl: 'textarea.css',
  shadow: false,
})
export class UiTextarea {
  @Prop({ mutable: true }) value?: string
  @Prop() disabled: boolean = false
  @Prop() elementId?: string
  @Prop() name?: string
  @Prop() placeholder?: string
  @Prop() rows: number = 3
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  @Event() uiInput: EventEmitter<string>
  @Event() uiChange: EventEmitter<string>
  @Event() uiBlur: EventEmitter<FocusEvent>

  private handleInput = (event: Event) => {
    const target = event.target as HTMLTextAreaElement
    this.value = target.value
    this.uiInput.emit(this.value)
  }

  private handleChange = (event: Event) => {
    const target = event.target as HTMLTextAreaElement
    this.value = target.value
    this.uiChange.emit(this.value)
  }

  private handleBlur = (event: FocusEvent) => {
    this.uiBlur.emit(event)
  }

  render() {
    return (
      <Host>
        <textarea
          {...this.attrs}
          class={cn(
            'flex min-h-20 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 transition-shadow',
            this.customClass,
          )}
          data-slot="textarea"
          disabled={this.disabled}
          id={this.elementId}
          name={this.name}
          onBlur={this.handleBlur}
          onChange={this.handleChange}
          onInput={this.handleInput}
          placeholder={this.placeholder}
          rows={this.rows}
          value={this.value}
        />
      </Host>
    )
  }
}
