import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Client } from '../../../core/models/client.model';
import { ClientService } from '../../../core/services/client.service';

@Component({
  selector: 'app-client-list',
  templateUrl: './client-list.component.html',
  styleUrls: ['./client-list.component.scss']
})
export class ClientListComponent implements OnInit {

  clients: Client[] = [];
  filteredClients: Client[] = [];

  displayedColumns: string[] = [
    'id',
    'name',
    'contactNumber',
    'email',
    'actions'
  ];

  constructor(
    private clientService: ClientService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.clients = this.clientService.getClients();
    this.filteredClients = [...this.clients];
  }

  search(event: KeyboardEvent): void {

    const value =
      (event.target as HTMLInputElement)
        .value
        .toLowerCase();

    this.filteredClients =
      this.clients.filter(client =>
        client.name.toLowerCase().includes(value) ||
        client.email.toLowerCase().includes(value)
      );
  }

  createClient(): void {
    this.router.navigate(['/clients/create']);
  }

  viewClient(id: number): void {
    this.router.navigate(['/clients/details', id]);
  }

  editClient(id: number): void {
    this.router.navigate(['/clients/edit', id]);
  }

  deleteClient(id: number): void {

    if (!confirm('Delete this client?')) {
      return;
    }

    this.clientService.deleteClient(id);
    this.loadClients();
  }
}