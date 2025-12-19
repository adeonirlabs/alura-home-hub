import { Component, Event, type EventEmitter, Host, h, Prop } from '@stencil/core'
import X from 'lucide-static/icons/x.svg'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dialog-close',
  styleUrl: 'close.css',
  shadow: false,
})
export class UiDialogClose {
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  @Event({ bubbles: true, composed: true }) uiDialogClose: EventEmitter<void>

  private handleClick = () => {
    this.uiDialogClose.emit()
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
        <button
          {...this.attrs}
          aria-label="Close dialog"
          class={cn('absolute top-4 right-4 rounded-sm opacity-70 transition-opacity', this.customClass)}
          data-slot="dialog-close"
          onClick={this.handleClick}
          onKeyDown={this.handleKeydown}
          type="button"
        >
          <span class="size-4" innerHTML={X} />
        </button>
      </Host>
    )
  }
}
