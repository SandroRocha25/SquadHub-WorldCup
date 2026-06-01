import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
  IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonBackButton,
  IonText } from '@ionic/angular/standalone';
import { TeamService } from '../../../core/services/team';
import { Team } from '../../../core/models/team';

@Component({
  selector: 'app-team-form',
  standalone: true,
  imports: [
    FormsModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
    IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonBackButton,
    IonText
  ],
  templateUrl: './team-form.page.html',
  styleUrls: ['./team-form.page.scss']
})
export class TeamFormPage implements OnInit {
  team: Team = {
    country: '',
    confederation: '',
    coach: '',
    fifaRanking: 0,
    flagUrl: ''
  };

  statusMessage = '';

  constructor(
    private teamService: TeamService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.teamService.getTeamById(id).subscribe((data: Team) => this.team = data);
    }
  }

  saveTeam(): void {
    this.statusMessage = '';

    if (!this.team.country?.trim()) {
      this.statusMessage = 'O campo País é obrigatório.';
      return;
    }

    if (this.team.id) {
      this.teamService.updateTeam(this.team.id, this.team).subscribe({
        next: () => this.router.navigate(['/teams']),
        error: (err) => {
          console.error('Erro ao atualizar seleção', err);
          this.statusMessage = 'Erro ao atualizar seleção.';
        }
      });
    } else {
      this.teamService.createTeam(this.team).subscribe({
        next: () => this.router.navigate(['/teams']),
        error: (err) => {
          console.error('Erro ao criar seleção', err);
          this.statusMessage = 'Erro ao guardar seleção.';
        }
      });
    }
  }
}