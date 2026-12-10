import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-two-way-binding-form',
  imports: [FormsModule],
  templateUrl: './two-way-binding-form.html',
})
export class TwoWayBindingForm {
  petForm = {
    nome: '',
    raca: '',
  };

  onSubmit() {
    console.log(this.petForm);
  }
}
