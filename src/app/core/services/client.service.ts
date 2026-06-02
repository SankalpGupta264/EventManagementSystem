import { Injectable } from '@angular/core';
import { Client } from '../models/client.model';
import { CLIENTS_DATA } from '../../shared/constants/clients-data';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private clients: Client[] = [...CLIENTS_DATA];

  getClients(): Client[] {
    return this.clients;
  }

  getClientById(id: number): Client | undefined {
    return this.clients.find(client => client.id === id);
  }

  createClient(client: Client): void {
    this.clients.push(client);
  }

  updateClient(updatedClient: Client): void {
    const index = this.clients.findIndex(
      client => client.id === updatedClient.id
    );

    if (index !== -1) {
      this.clients[index] = updatedClient;
    }
  }

  deleteClient(id: number): void {
    this.clients = this.clients.filter(
      client => client.id !== id
    );
  }
}