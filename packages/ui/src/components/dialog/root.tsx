import { Component, Element, Event, type EventEmitter, Host, h, Listen, Method, Prop, State } from '@stencil/core'

@Component({
  tag: 'ui-dialog',
  styleUrl: 'root.css',
  shadow: true,
})
export class UiDialog {
  @Element() el: HTMLElement

  @State() isOpen: boolean = false

  @Prop() class: string

  @Event() uiOpenChange: EventEmitter<boolean>

  @Method()
  async open() {
    this.isOpen = true
    this.uiOpenChange.emit(true)
    document.body.style.overflow = 'hidden'
  }

  @Method()
  async close() {
    this.isOpen = false
    this.uiOpenChange.emit(false)
    document.body.style.overflow = ''
  }

  @Listen('keydown', { target: 'window' })
  handleEscape(event: KeyboardEvent) {
    if (event.key === 'Escape' && this.isOpen) {
      this.close()
    }
  }

  @Listen('uiDialogClose')
  handleDialogClose() {
    this.close()
  }

  disconnectedCallback() {
    document.body.style.overflow = ''
  }

  render() {
    return (
      <Host data-slot="dialog">
        <slot name="trigger" />
        {this.isOpen && <slot />}
      </Host>
    )
  }
}
