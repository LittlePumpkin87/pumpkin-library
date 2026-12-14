import { Component, computed, input } from '@angular/core';
import { IconComponent } from 'pumpkin-library/icon';
import { RouterModule } from '@angular/router';
import { CTA, LinkVariant } from '../interfaces/atom.interface';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'pumpkin-lib-link',
  imports: [IconComponent, RouterModule, NgTemplateOutlet],
  templateUrl: './link.component.html',
  styleUrls: ['./link.component.scss'],
})
export class LinkComponent {
  item = input.required<CTA>();
  variant = input<LinkVariant>('text');
  iconPosition = computed(() => this.item().iconPosition ?? 'right');
}
