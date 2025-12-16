import { Component, Event, type EventEmitter, Host, h, Prop } from '@stencil/core'
import X from 'lucide-static/icons/x.svg?raw'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dialog-close',
  styleUrl: 'close.css',
  shadow: true,
})
export class UiDialogClose {
  @Prop() class: string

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
          data-slot="dialog-close"
          type="button"
          onClick={this.handleClick}
          onKeyDown={this.handleKeydown}
          aria-label="Close dialog"
          class={cn(
            'absolute top-4 right-4 rounded-sm opacity-70 transition-opacity',
            'hover:opacity-100',
            'focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2',
            'disabled:pointer-events-none',
            this.class,
          )}
        >
          <span class="size-4 [&>svg]:size-full" innerHTML={X} />
        </button>
      </Host>
    )
  }
}
