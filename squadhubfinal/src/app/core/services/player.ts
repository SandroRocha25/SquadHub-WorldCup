import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Player } from '../models/player';

@Injectable({ providedIn: 'root' })
export class PlayerService {
  private readonly API_URL = 'https://69deab93d6de26e119282095.mockapi.io/player';
  
  constructor(private http: HttpClient) {}
  
  getPlayers(): Observable<Player[]> { 
    return this.http.get<Player[]>(this.API_URL); 
  }
  getPlayerById(id: string): Observable<Player> { 
    return this.http.get<Player>(`${this.API_URL}/${id}`); 
  }
  createPlayer(player: Player): Observable<Player> { 
    return this.http.post<Player>(this.API_URL, player); 
  }
  updatePlayer(id: string, player: Player): Observable<Player> { 
    return this.http.put<Player>(`${this.API_URL}/${id}`, player); 
  }
  deletePlayer(id: string): Observable<any> { 
    return this.http.delete(`${this.API_URL}/${id}`); 
  }
}