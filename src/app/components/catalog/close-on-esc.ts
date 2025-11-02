import { Directive, HostListener, inject } from '@angular/core';
import { DialogService } from '../../services/dialog-service/dialog-service';

@Directive({
  selector: '[appCloseOnEsc]',
  standalone: true,
})
export class CloseOnEscDirective {
  readonly #dialog = inject(DialogService);

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.#dialog.closeDialog();
    }
  }
}
