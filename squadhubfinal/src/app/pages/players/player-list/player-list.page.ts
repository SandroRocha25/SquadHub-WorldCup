import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
  IonList, IonItem, IonLabel, IonAvatar, IonBadge, IonSpinner, IonIcon,
  IonChip, IonCard, IonSearchbar } from '@ionic/angular/standalone';
import { PlayerService } from '../../../core/services/player';
import { Player } from '../../../core/models/player';
import { addIcons } from 'ionicons';
import { add, refreshOutline } from 'ionicons/icons';

@Component({
  selector: 'app-player-list',
  standalone: true,
  imports: [
    RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
    IonList, IonItem, IonLabel, IonAvatar, IonBadge, IonSpinner, IonIcon,
    IonChip, IonCard, IonSearchbar
  ],
  templateUrl: './player-list.page.html',
  styleUrls: ['./player-list.page.scss']
})
export class PlayerListPage implements OnInit {
  players = signal<Player[]>([]);
  sortedPlayers = signal<Player[]>([]);
  isLoading = signal<boolean>(true);

  goalsSortAsc = true;
  capsSortAsc = true;
  searchTerm = '';

  constructor(private playerService: PlayerService) {
    addIcons({ add, refreshOutline });
  }

  ngOnInit(): void {
    this.loadPlayers();
  }

  ionViewWillEnter(): void {
    this.loadPlayers();
  }

  loadPlayers(): void {
    this.isLoading.set(true);
    this.playerService.getPlayers().subscribe({
      next: (data: Player[]) => {
        this.players.set(data);
        this.sortedPlayers.set([...data]);
        this.isLoading.set(false);
      },
      error: (err: any) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }

  search(event: any): void {
    const term = event.target.value?.toLowerCase() || '';
    this.searchTerm = term;
    const filtered = this.players().filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.position.toLowerCase().includes(term) ||
      p.club.toLowerCase().includes(term)
    );
    this.sortedPlayers.set(filtered);
  }

  sortByGoals(): void {
    const sorted = [...this.sortedPlayers()].sort((a, b) =>
      this.goalsSortAsc ? b.goals - a.goals : a.goals - b.goals
    );
    this.sortedPlayers.set(sorted);
    this.goalsSortAsc = !this.goalsSortAsc;
  }

  sortByCaps(): void {
    const sorted = [...this.sortedPlayers()].sort((a, b) =>
      this.capsSortAsc ? b.caps - a.caps : a.caps - b.caps
    );
    this.sortedPlayers.set(sorted);
    this.capsSortAsc = !this.capsSortAsc;
  }

  resetSort(): void {
    const term = this.searchTerm;
    const filtered = this.players().filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.position.toLowerCase().includes(term) ||
      p.club.toLowerCase().includes(term)
    );
    this.sortedPlayers.set(filtered);
  }

  deletePlayer(id: string): void {
    if (confirm('Tens a certeza que queres eliminar este jogador?')) {
      this.playerService.deletePlayer(id).subscribe({
        next: () => {
          const updated = this.players().filter(p => p.id !== id);
          this.players.set(updated);
          this.sortedPlayers.set(updated);
        },
        error: (err) => console.error('Erro ao eliminar jogador', err)
      });
    }
  }
}