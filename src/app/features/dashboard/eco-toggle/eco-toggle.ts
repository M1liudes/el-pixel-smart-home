import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-eco-toggle',
  imports: [],
  templateUrl: './eco-toggle.html',
  styleUrl: './eco-toggle.css',
})
export class EcoToggle {
  systemActive = input(false);

  checked = model<boolean>(false);

  onToggle(event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.checked.set(isChecked);
  }
}
