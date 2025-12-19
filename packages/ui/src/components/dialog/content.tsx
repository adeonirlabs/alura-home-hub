import { Component, Event, type EventEmitter, Host, h, Prop } from '@stencil/core'
import { cn } from '../../utils/cn'

@Component({
  tag: 'ui-dialog-content',
  styleUrl: 'content.css',
  shadow: false,
})
export class UiDialogContent {
  @Prop() customClass: string
  @Prop() attrs?: Record<string, unknown>

  @Event() dialogClose: EventEmitter<void>

  private handleBackdropClick = (event: MouseEvent) => {
    if (event.target === event.currentTarget) {
      this.dialogClose.emit()
    }
  }

  render() {
    return (
      <Host>
        {/* biome-ignore lint/a11y/noStaticElementInteractions: backdrop overlay closes on click */}
        {/* biome-ignore lint/a11y/useKeyWithClickEvents: ESC key handled in ui-dialog root */}
        <div class="fixed inset-0 z-50 bg-black/80" data-slot="dialog-overlay" onClick={this.handleBackdropClick} />
        <div
          {...this.attrs}
          aria-modal="true"
          class={cn(
            'fixed top-1/2 left-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 rounded-lg border border-zinc-200 bg-white p-6 shadow-lg',
            this.customClass,
          )}
          data-slot="dialog-content"
          role="dialog"
        >
          <slot />
        </div>
      </Host>
    )
  }
}
