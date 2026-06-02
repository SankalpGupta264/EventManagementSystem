import { Component, OnInit } from '@angular/core';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { Crew } from '../../../core/models/crew.model';
import { CrewService } from '../../../core/services/crew.service';

@Component({
  selector: 'app-crew-details',
  templateUrl: './crew-details.component.html',
  styleUrls: ['./crew-details.component.scss']
})
export class CrewDetailsComponent implements OnInit {

  crew?: Crew;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private crewService: CrewService
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.crew =
      this.crewService.getCrewById(id);
  }

  editCrew(): void {

    this.router.navigate([
      '/crews/edit',
      this.crew?.id
    ]);
  }

  goBack(): void {

    this.router.navigate([
      '/crews'
    ]);
  }
}