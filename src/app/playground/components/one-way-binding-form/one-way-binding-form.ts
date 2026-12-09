import { FormsModule, NgForm } from '@angular/forms';
import { Component } from '@angular/core';

@Component({
  selector: 'app-one-way-binding-form',
  imports: [FormsModule],
  templateUrl: './one-way-binding-form.html',
})
export class OneWayBindingForm {
  racaDoCachorro = 'Maltês';

  onSubmit(form: NgForm) {
    console.log(form.value);
  }
}
