import { Component, input, model } from '@angular/core';

@Component({
    selector: 'app-eco-toggle',
    imports: [],
    templateUrl: './eco-toggle.html',
    styleUrl: './eco-toggle.css',
})
export class EcoToggle {
    public readonly checked = model<boolean>(false);
    public readonly systemActive = input(false);

    public onToggle(event: Event) {
        const isChecked = (event.target as HTMLInputElement).checked;
        this.checked.set(isChecked);
    }
}
