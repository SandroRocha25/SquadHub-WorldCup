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
    // edição — verifica se já existe outra equipa com o mesmo país
    this.teamService.getTeams().subscribe({
      next: (teams) => {
        const duplicate = teams.some(t => 
          t.country.toLowerCase() === this.team.country.toLowerCase() && t.id !== this.team.id
        );
        if (duplicate) {
          this.statusMessage = 'Já existe uma seleção com este país.';
          return;
        }
        this.teamService.updateTeam(this.team.id!, this.team).subscribe({
          next: () => this.router.navigate(['/teams']),
          error: (err) => {
            console.error('Erro ao atualizar seleção', err);
            this.statusMessage = 'Erro ao atualizar seleção.';
          }
        });
      }
    });
  } else {
    // criação — verifica se já existe equipa com o mesmo país
    this.teamService.getTeams().subscribe({
      next: (teams) => {
        const duplicate = teams.some(t => 
          t.country.toLowerCase() === this.team.country.toLowerCase()
        );
        if (duplicate) {
          this.statusMessage = 'Já existe uma seleção com este país.';
          return;
        }
        this.teamService.createTeam(this.team).subscribe({
          next: () => this.router.navigate(['/teams']),
          error: (err) => {
            console.error('Erro ao criar seleção', err);
            this.statusMessage = 'Erro ao guardar seleção.';
          }
        });
      }
    });
  }
}
}