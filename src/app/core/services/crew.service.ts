import { Injectable } from '@angular/core';

import { Crew } from '../models/crew.model';
import { CREWS_DATA } from '../../shared/constants/crews-data';

@Injectable({
  providedIn: 'root'
})
export class CrewService {

  private crews: Crew[] = [...CREWS_DATA];

  getCrews(): Crew[] {
    return this.crews;
  }

  getCrewById(id: number): Crew | undefined {
    return this.crews.find(
      crew => crew.id === id
    );
  }

  createCrew(crew: Crew): void {
    this.crews.push(crew);
  }

  updateCrew(updatedCrew: Crew): void {

    const index = this.crews.findIndex(
      crew => crew.id === updatedCrew.id
    );

    if (index !== -1) {
      this.crews[index] = updatedCrew;
    }
  }

  deleteCrew(id: number): void {

    this.crews = this.crews.filter(
      crew => crew.id !== id
    );
  }
}