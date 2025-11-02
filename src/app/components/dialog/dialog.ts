import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BrowserModule } from '@angular/platform-browser';
import { DialogService } from '../../services/dialog-service/dialog-service';

@Component({
  selector: 'app-dialog',
  imports: [BrowserModule],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
})
export class DialogComponent {
  readonly #dialog = inject(DialogService);

  dynamicComponent = toSignal(this.#dialog.dialogState);
  closeIcon: string = '/assets/image/plus-circle.svg';
  closeActive: boolean = false;
  timerId: number | null = null;

  closeDialog() {
    this.#dialog.closeDialog();
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
    }
  }

  activeIcon() {
    this.closeActive = true;
    this.timerId = setTimeout(() => {
      this.closeDialog();
    }, 500);
  }
}
