import {
  Component,
  Element,
  Event,
  type EventEmitter,
  Host,
  h,
  Listen,
  Method,
  Prop,
  State,
  Watch,
} from '@stencil/core'

@Component({
  tag: 'ui-dialog',
  styleUrl: 'root.css',
  shadow: false,
})
export class UiDialog {
  private static openDialogCount = 0

  @Element() el: HTMLElement

  @State() isOpen: boolean = false

  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  @Event() openChange: EventEmitter<boolean>

  @Method()
  async open() {
    if (UiDialog.openDialogCount === 0) {
      document.body.style.overflow = 'hidden'
    }
    UiDialog.openDialogCount++
    this.isOpen = true
    this.openChange.emit(true)
  }

  @Method()
  async close() {
    UiDialog.openDialogCount--
    if (UiDialog.openDialogCount === 0) {
      document.body.style.overflow = ''
    }
    this.isOpen = false
    this.openChange.emit(false)
  }

  @Watch('isOpen')
  handleOpenChange(newValue: boolean) {
    if (newValue) {
      window.addEventListener('keydown', this.handleEscape)
    } else {
      window.removeEventListener('keydown', this.handleEscape)
    }
  }

  handleEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && this.isOpen) {
      this.close()
    }
  }

  @Listen('dialogClose')
  handleDialogClose() {
    this.close()
  }

  disconnectedCallback() {
    window.removeEventListener('keydown', this.handleEscape)
    if (this.isOpen) {
      UiDialog.openDialogCount--
      if (UiDialog.openDialogCount === 0) {
        document.body.style.overflow = ''
      }
    }
  }

  render() {
    return (
      <Host {...this.attrs} data-slot="dialog">
        <slot name="trigger" />
        {this.isOpen && <slot />}
      </Host>
    )
  }
}
