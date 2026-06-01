import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle,
  IonSpinner, IonIcon, IonGrid, IonRow, IonCol, IonSearchbar, IonList, IonAvatar, IonLabel } from '@ionic/angular/standalone';
import { TeamService } from '../../../core/services/team';
import { PlayerService } from '../../../core/services/player';
import { Team } from '../../../core/models/team';
import { addIcons } from 'ionicons';
import { add, globeOutline, trophyOutline } from 'ionicons/icons';

@Component({
  selector: 'app-team-list',
  standalone: true,
  imports: [IonLabel, IonAvatar, IonList, 
    RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle,
    IonSpinner, IonIcon, IonGrid, IonRow, IonCol, IonSearchbar
  ],
  templateUrl: './team-list.page.html',
  styleUrls: ['./team-list.page.scss']
})
export class TeamListPage implements OnInit {
  teams = signal<Team[]>([]);
  filteredTeams = signal<Team[]>([]);
  isLoading = signal<boolean>(true);
  searchTerm = '';

  constructor(
    private teamService: TeamService,
    private playerService: PlayerService
  ) {
    addIcons({ add, globeOutline, trophyOutline });
  }

  ngOnInit(): void {
    this.loadTeams();
  }

  ionViewWillEnter(): void {
    this.loadTeams();
  }

  loadTeams(): void {
    this.isLoading.set(true);
    this.teamService.getTeams().subscribe({
      next: (data: Team[]) => {
        this.teams.set(data);
        this.filteredTeams.set(data);
        this.isLoading.set(false);
      },
      error: (err: Error) => {
        console.error('Erro ao carregar seleções', err);
        this.isLoading.set(false);
      }
    });
  }

  search(event: any): void {
    const term = event.target.value?.toLowerCase() || '';
    this.searchTerm = term;
    const filtered = this.teams().filter(t =>
      t.country.toLowerCase().includes(term) ||
      t.confederation.toLowerCase().includes(term)
    );
    this.filteredTeams.set(filtered);
  }

  deleteTeam(id: string): void {
    if (confirm('Tens a certeza que queres eliminar esta seleção?')) {
      this.playerService.getPlayers().subscribe({
        next: (players) => {
          const hasPlayers = players.some(p => p.teamId === id);
          if (hasPlayers) {
            alert('Não é possível eliminar esta seleção porque tem jogadores associados. Remove os jogadores primeiro.');
            return;
          }
          this.teamService.deleteTeam(id).subscribe({
            next: () => {
              const updated = this.teams().filter(t => t.id !== id);
              this.teams.set(updated);
              this.filteredTeams.set(updated);
            },
            error: (err) => console.error('Erro ao eliminar seleção', err)
          });
        },
        error: (err) => console.error('Erro ao verificar jogadores', err)
      });
    }
  }
}