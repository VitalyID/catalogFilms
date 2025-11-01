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

  closeDialog() {
    this.#dialog.closeDialog();
  }
}
