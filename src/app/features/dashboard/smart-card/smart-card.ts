import { Component, input, output } from '@angular/core';
import { DeviceConfig } from '../models/smart-home';

@Component({
  selector: 'app-smart-card',
  imports: [],
  templateUrl: './smart-card.html',
  styleUrl: './smart-card.css',
})
export class SmartCard {
  systemActive = input(false);
  device = input.required<DeviceConfig>();
  value = input<number>(0);

  valueChange = output<number>();

  onIncrease() {
    this.valueChange.emit(1);
  }

  onDecrease() {
    this.valueChange.emit(-1);
  }
}
