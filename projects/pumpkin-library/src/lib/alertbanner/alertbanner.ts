import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertItem } from '../interfaces/organism.interface';
import { IconComponent } from '../icon/icon.component';
import { LinkComponent } from '../link/link.component';

@Component({
  selector: 'pumpkin-lib-alertbanner',
  imports: [IconComponent, CommonModule, LinkComponent],
  templateUrl: './alertbanner.html',
  styleUrl: './alertbanner.scss',
})
export class Alertbanner {
  item = input<AlertItem>();
  isVisible: boolean = true;

  close() {
    this.isVisible = false;
  }
}
