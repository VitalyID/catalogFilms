import { Type } from '@angular/core';

export interface DialogConf {
  component: Type<unknown>;
  props: Record<string, unknown>;
  isOpen: boolean;
}
