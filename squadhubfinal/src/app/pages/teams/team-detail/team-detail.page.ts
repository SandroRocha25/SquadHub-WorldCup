import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSpinner,
  IonItem, IonLabel, IonList, IonAvatar, IonBackButton, IonIcon } from '@ionic/angular/standalone';
import { TeamService } from '../../../core/services/team';
import { PlayerService } from '../../../core/services/player';
import { Team } from '../../../core/models/team';
import { Player } from '../../../core/models/player';
import { addIcons } from 'ionicons';
import { peopleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-team-detail',
  standalone: true,
  imports: [
    RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSpinner,
    IonItem, IonLabel, IonList, IonAvatar, IonBackButton, IonIcon
  ],
  templateUrl: './team-detail.page.html',
  styleUrls: ['./team-detail.page.scss']
})
export class TeamDetailPage implements OnInit {
  team = signal<Team | null>(null);
  teamPlayers = signal<Player[]>([]);

  constructor(
    private route: ActivatedRoute,
    private teamService: TeamService,
    private playerService: PlayerService
  ) {
    addIcons({ peopleOutline });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.teamService.getTeamById(id).subscribe(data => this.team.set(data));
      this.playerService.getPlayers().subscribe(players => {
        const filtered = players.filter(p => p.teamId === id);
        this.teamPlayers.set(filtered);
      });
    }
  }
}