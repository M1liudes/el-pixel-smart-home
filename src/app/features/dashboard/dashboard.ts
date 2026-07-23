import { Component, inject } from '@angular/core';
import { EcoToggle } from './eco-toggle/eco-toggle';
import { SmartCard } from './smart-card/smart-card';
import { SmartHome } from './services/smart-home';
import { NgClass } from '@angular/common';

@Component({
    selector: 'app-dashboard',
    imports: [EcoToggle, SmartCard, NgClass],
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.css',
})
export class Dashboard {
    public readonly smartHome = inject(SmartHome);

    public getDeviceValue(type: 'light' | 'audio' | 'climate'): number {
        if (type === 'light') return this.smartHome.light();
        if (type === 'audio') return this.smartHome.audio();
        if (type === 'climate') return this.smartHome.climat();
        return 0;
    }

    public getEnergyPercent(): number {
        const maxEnergy = 400;
        return Math.min(
            100,
            (this.smartHome.sumEnergyConsumption() / maxEnergy) * 100,
        );
    }

    public onDeviceValueChange(
        type: 'light' | 'audio' | 'climate',
        delta: number,
    ) {
        this.smartHome.updateDeviceValue(type, delta);
    }
}
