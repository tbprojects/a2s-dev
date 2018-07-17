import { Component } from '@angular/core';
import { SpaceShipType } from '../space-ship-type.enum';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { OrderFormValue } from '../order-form-value';

interface SpaceShipTypeOption {
  label: string;
  value: SpaceShipType;
}

@Component({
  selector: 'app-engineers-room',
  imports: [ReactiveFormsModule],
  templateUrl: './engineers-room.component.html',
  styleUrls: ['./engineers-room.component.css']
})
export class EngineersRoomComponent {
  spaceShipTypeOptions: SpaceShipTypeOption[] = [
    {label: 'Myśliwiec', value: SpaceShipType.Fighter},
    {label: 'Bombowiec', value: SpaceShipType.Bomber}
  ];

  form = new FormGroup({
    shipType: new FormControl<SpaceShipType>(SpaceShipType.Fighter, {
      validators: [Validators.required],
      nonNullable: true
    }),
    shipCount: new FormControl<number>(1, {
      validators: [Validators.required, Validators.min(1), Validators.max(5)],
      nonNullable: true
    })
  });

  orderSpaceShips(): void {
    const formValue: OrderFormValue = this.form.getRawValue();
    console.log(formValue);
  }

}
