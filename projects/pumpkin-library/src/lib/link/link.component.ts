import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from 'pumpkin-library/icon';
import { RouterModule } from '@angular/router';
import { CTA } from '../interfaces/atom.interface';

@Component({
  selector: 'pumpkin-lib-link',
  imports: [CommonModule, IconComponent, RouterModule],
  templateUrl: './link.component.html',
  styleUrls: ['./link.component.scss'],
})
export class LinkComponent {
  item = input<CTA>();
}
