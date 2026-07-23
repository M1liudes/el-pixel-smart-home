export interface DeviceConfig {
    id: string;
    name: string;
    type: 'light' | 'audio' | 'climate';
    minValue: number;
    maxValue: number;
    defaultValue: number;
    unit: string;
}

export interface SmartHomeState {
    isMasterPowerOn: boolean;
    ecoMode: boolean;
    light: number;
    audioVolume: number;
    temperature: number;
}
