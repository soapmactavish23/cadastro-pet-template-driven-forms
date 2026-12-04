import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-two-way-data-binding',
  imports: [FormsModule],
  templateUrl: './two-way-data-binding.html',
})
export class TwoWayDataBinding {
  nomeDoCachorro: string = 'Rex';
  racaDoCachorro: string = 'Labrador';

  onInputChange(value: string) {
    this.nomeDoCachorro = value;
  }

  update() {
    // Update logic here
  }
}
