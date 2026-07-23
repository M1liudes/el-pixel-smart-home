import { computed, Injectable, signal, effect } from '@angular/core';
import { SMART_DEVICES, INITIAL_HOME_STATE } from '../data/mock-smart-home';

@Injectable({
    providedIn: 'root',
})
export class SmartHome {
    public readonly audio = signal(INITIAL_HOME_STATE.audioVolume);
    public readonly climat = signal(INITIAL_HOME_STATE.temperature);
    public device = signal(SMART_DEVICES);
    public ecoMode = signal(false);
    public readonly light = signal(INITIAL_HOME_STATE.light);
    public readonly systemActive = signal(true);

    public readonly sumEnergyConsumption = computed(() => {
        if (!this.systemActive()) {
            return 0;
        }

        const lightCost = this.light() * 1.5;
        const audioCost = this.audio() * 0.9;
        const climatCost = this.climat() > 22 ? 200 : 50;

        return Math.round(lightCost + audioCost + climatCost);
    });

    public readonly statusHome = computed(() => {
        if (!this.systemActive()) {
            return {
                text: 'Дом обесточен',
                type: 'danger',
            };
        }
        if (this.sumEnergyConsumption() > 250) {
            return {
                text: 'Высокое энергопотребление',
                type: 'warning',
            };
        }
        return {
            text: 'Все системы в норме',
            type: 'ok',
        };
    });

    private audioWarning = false;

    constructor() {
        effect(() => {
            if (this.ecoMode()) {
                this.light.set(20);
                this.climat.set(22);
            }
        });

        effect(() => {
            if (this.systemActive() && this.audio() > 80) {
                if (!this.audioWarning) {
                    alert('Громкость музыки превышает 80%!');
                    this.audioWarning = true;
                }
            } else {
                this.audioWarning = false;
            }
        });
    }

    public togleSystem(): void {
        this.systemActive.update((value) => !value);
        this.ecoMode.set(false);
    }

    public updateDeviceValue(
        type: 'light' | 'audio' | 'climate',
        delta: number,
    ) {
        if (!this.systemActive()) return;

        if (type === 'light' || type === 'climate') {
            this.ecoMode.set(false);
        }

        const deviceConfig = this.device().find((d) => d.type === type);
        if (!deviceConfig) return;

        if (type === 'light') {
            this.light.update((v) =>
                Math.min(
                    deviceConfig.maxValue,
                    Math.max(deviceConfig.minValue, v + delta),
                ),
            );
        } else if (type === 'audio') {
            this.audio.update((v) =>
                Math.min(
                    deviceConfig.maxValue,
                    Math.max(deviceConfig.minValue, v + delta),
                ),
            );
        } else if (type === 'climate') {
            this.climat.update((v) =>
                Math.min(
                    deviceConfig.maxValue,
                    Math.max(deviceConfig.minValue, v + delta),
                ),
            );
        }
    }
}
