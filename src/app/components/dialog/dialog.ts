import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DialogService } from '../../services/dialog-service/dialog-service';
// import { BrowserModule } from "@angular/platform-browser";

@Component({
  selector: 'app-dialog',
  imports: [],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
})
export class DialogComponent {
  readonly #dialog = inject(DialogService);

  dialog = toSignal(this.#dialog.dialogState);

  closeDialog() {
    this.#dialog.closeDialog()
  }
}
