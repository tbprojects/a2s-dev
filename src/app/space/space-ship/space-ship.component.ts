import { Component, Input } from '@angular/core';
import { SpaceShip } from '../space-ship';

@Component({
  selector: 'app-space-ship',
  imports: [],
  templateUrl: './space-ship.component.html',
  styleUrl: './space-ship.component.css'
})
export class SpaceShipComponent {
  @Input({required: true}) spaceShip!: SpaceShip;

}
