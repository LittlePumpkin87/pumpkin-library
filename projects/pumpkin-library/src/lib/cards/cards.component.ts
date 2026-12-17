import { Component, input } from '@angular/core';
import { LinkComponent } from '../link/link.component';
import { IconComponent } from '../icon/icon.component';
import { Card } from '../interfaces/molecule.interface';

@Component({
  selector: 'pumpkin-lib-cards',
  imports: [LinkComponent, IconComponent],
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.scss',
})
export class CardsComponent {
  items = input<Card[]>([]);
}
