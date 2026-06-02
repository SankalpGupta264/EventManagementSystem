import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Crew } from '../../../core/models/crew.model';
import { CrewService } from '../../../core/services/crew.service';

@Component({
  selector: 'app-crew-list',
  templateUrl: './crew-list.component.html',
  styleUrls: ['./crew-list.component.scss']
})
export class CrewListComponent implements OnInit {

  crews: Crew[] = [];
  filteredCrews: Crew[] = [];

  displayedColumns: string[] = [
    'id',
    'name',
    'role',
    'contactNumber',
    'availability',
    'actions'
  ];

  constructor(
    private crewService: CrewService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCrews();
  }

  loadCrews(): void {

    this.crews =
      this.crewService.getCrews();

    this.filteredCrews = [
      ...this.crews
    ];
  }

  search(event: KeyboardEvent): void {

    const value =
      (event.target as HTMLInputElement)
        .value
        .toLowerCase();

    this.filteredCrews =
      this.crews.filter(
        crew =>
          crew.name.toLowerCase().includes(value) ||
          crew.role.toLowerCase().includes(value)
      );
  }

  createCrew(): void {
    this.router.navigate(['/crews/create']);
  }

  viewCrew(id: number): void {
    this.router.navigate(['/crews/details', id]);
  }

  editCrew(id: number): void {
    this.router.navigate(['/crews/edit', id]);
  }

  deleteCrew(id: number): void {

    if (!confirm('Delete this crew member?')) {
      return;
    }

    this.crewService.deleteCrew(id);
    this.loadCrews();
  }
}