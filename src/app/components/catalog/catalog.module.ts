import { NgModule } from '@angular/core';

import { CommonModule } from '@angular/common';
import { CardComponent } from '../shared/card/card';
import { CatalogComponent } from './catalog';
import { DialogComponent } from '../dialog/dialog';

@NgModule({
  imports: [CommonModule, CardComponent, DialogComponent],
  exports: [CatalogComponent],
  declarations: [CatalogComponent],
  providers: [],
})
export class CatalogModule {}
