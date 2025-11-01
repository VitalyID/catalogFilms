import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  dialogState = new BehaviorSubject<boolean>(false);

  openDialog() {
    this.dialogState.next(true);
  }

  closeDialog() {
    this.dialogState.next(false);
  }
}
