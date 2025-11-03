import { NgModule } from '@angular/core';

import { CommonModule } from '@angular/common';
import { CardComponent } from '../shared/card/card';
import { DialogComponent } from '../shared/dialog/dialog';
import { CatalogComponent } from './catalog';
import { CloseOnEscDirective } from './close-on-esc';

@NgModule({
  imports: [CommonModule, CardComponent, DialogComponent, CloseOnEscDirective],
  exports: [CatalogComponent],
  declarations: [CatalogComponent],
  providers: [],
})
export class CatalogModule {}
