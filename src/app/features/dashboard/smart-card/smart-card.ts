import { Component, input, output } from '@angular/core';
import { DeviceConfig } from '../models/smart-home';

@Component({
    selector: 'app-smart-card',
    imports: [],
    templateUrl: './smart-card.html',
    styleUrl: './smart-card.css',
})
export class SmartCard {
    public readonly device = input.required<DeviceConfig>();
    public readonly systemActive = input(false);
    public readonly value = input<number>(0);
    public readonly valueChange = output<number>();

    public getPercent(): number {
        const d = this.device();
        return ((this.value() - d.minValue) / (d.maxValue - d.minValue)) * 100;
    }

    public onDecrease() {
        this.valueChange.emit(-1);
    }

    public onIncrease() {
        this.valueChange.emit(1);
    }
}
