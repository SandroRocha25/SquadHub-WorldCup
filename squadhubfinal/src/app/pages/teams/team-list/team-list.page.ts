import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle,
  IonSpinner, IonIcon, IonGrid, IonRow, IonCol } from '@ionic/angular/standalone';
import { TeamService } from '../../../core/services/team';
import { Team } from '../../../core/models/team';
import { addIcons } from 'ionicons';
import { add, globeOutline, trophyOutline } from 'ionicons/icons';

@Component({
  selector: 'app-team-list',
  standalone: true,
  imports: [
    RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle,
    IonSpinner, IonIcon, IonGrid, IonRow, IonCol
  ],
  templateUrl: './team-list.page.html',
  styleUrls: ['./team-list.page.scss']
})
export class TeamListPage implements OnInit {
  teams = signal<Team[]>([]);
  isLoading = signal<boolean>(true);

  constructor(private teamService: TeamService) {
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
        this.isLoading.set(false);
      },
      error: (err: Error) => {
        console.error('Erro ao carregar seleções', err);
        this.isLoading.set(false);
      }
    });
  }

  deleteTeam(id: string): void {
    if (confirm('Tens a certeza que queres eliminar esta seleção?')) {
      this.teamService.deleteTeam(id).subscribe({
        next: () => {
          const updated = this.teams().filter(t => t.id !== id);
          this.teams.set(updated);
        },
        error: (err) => console.error('Erro ao eliminar seleção', err)
      });
    }
  }
}