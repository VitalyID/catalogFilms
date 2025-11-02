import { NgModule } from '@angular/core';

import { CommonModule } from '@angular/common';
import { DialogComponent } from '../dialog/dialog';
import { CardComponent } from '../shared/card/card';
import { CatalogComponent } from './catalog';
import { CloseOnEscDirective } from './close-on-esc';

@NgModule({
  imports: [CommonModule, CardComponent, DialogComponent, CloseOnEscDirective],
  exports: [CatalogComponent],
  declarations: [CatalogComponent],
  providers: [],
})
export class CatalogModule {}
