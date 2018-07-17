import { Component, ViewChild } from '@angular/core';
import { SpaceShipComponent } from '../space-ship/space-ship.component';
import { SpaceShip } from '../space-ship';
import { Pilot } from '../pilot';
import { PilotRoomComponent } from '../pilot-room/pilot-room.component';
import { EngineersRoomComponent } from '../engineers-room/engineers-room.component';

@Component({
  selector: 'app-hangar',
  imports: [SpaceShipComponent, PilotRoomComponent, EngineersRoomComponent],
  templateUrl: './hangar.component.html',
  styleUrl: './hangar.component.css',
})
export class HangarComponent {
  @ViewChild(PilotRoomComponent) pilotRoom!: PilotRoomComponent;
  spaceShips: SpaceShip[] = [];
  selectedPilot: Pilot | null = null;

  assignPilot(spaceShip: SpaceShip): void {
    if (!this.selectedPilot) { return; }
    spaceShip.pilot = this.selectedPilot;
    this.pilotRoom.removePilot(this.selectedPilot);
  }

  dismissPilot(spaceShip: SpaceShip): void {
    if (!spaceShip.pilot) { return; }
    this.pilotRoom.addPilot(spaceShip.pilot);
    delete spaceShip.pilot;
  }

  setSelectedPilot(pilot: Pilot | null) {
    this.selectedPilot = pilot;
  }
}
