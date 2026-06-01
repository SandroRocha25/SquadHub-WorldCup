import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
  IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonCheckbox,
  IonBackButton, IonText } from '@ionic/angular/standalone';
import { PlayerService } from '../../../core/services/player';
import { TeamService } from '../../../core/services/team';
import { Player } from '../../../core/models/player';
import { Team } from '../../../core/models/team';

@Component({
  selector: 'app-player-form',
  standalone: true,
  imports: [
    FormsModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
    IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonCheckbox,
    IonBackButton, IonText
  ],
  templateUrl: './player-form.page.html',
  styleUrls: ['./player-form.page.scss']
})
export class PlayerFormPage implements OnInit {
  player: Player = {
    name: '',
    position: '',
    number: 0,
    teamId: '',
    isStartingXI: false,
    fotoUrl: '',
    birthDate: '',
    club: '',
    caps: 0,
    goals: 0
  };

  teams: Team[] = [];
  statusMessage = '';

  constructor(
    private playerService: PlayerService,
    private teamService: TeamService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.teamService.getTeams().subscribe({
      next: (data: Team[]) => {
        this.teams = data;
        this.cdr.detectChanges();
      },
      error: (err: Error) => console.error('Erro ao carregar seleções', err)
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.playerService.getPlayerById(id).subscribe({
        next: (data: Player) => {
          this.player = data;
          this.cdr.detectChanges();
        },
        error: (err: Error) => console.error('Erro ao carregar jogador', err)
      });
    }
  }

  savePlayer(): void {
  this.statusMessage = '';

  if (!this.player.name?.trim()) {
    this.statusMessage = 'O campo Nome é obrigatório.';
    return;
  }

  if (!this.player.teamId) {
    this.statusMessage = 'Tens de selecionar uma seleção.';
    return;
  }

  this.playerService.getPlayers().subscribe({
    next: (players) => {
      const duplicate = players.some(p =>
        p.name.toLowerCase() === this.player.name.toLowerCase() &&
        p.teamId === this.player.teamId &&
        p.id !== this.player.id
      );

      if (duplicate) {
        this.statusMessage = 'Já existe um jogador com este nome nesta seleção.';
        return;
      }

      if (this.player.id) {
        this.playerService.updatePlayer(this.player.id, this.player).subscribe({
          next: () => this.router.navigate(['/players']),
          error: (err: Error) => {
            console.error('Erro ao atualizar jogador', err);
            this.statusMessage = 'Erro ao atualizar jogador.';
          }
        });
      } else {
        this.playerService.createPlayer(this.player).subscribe({
          next: () => this.router.navigate(['/players']),
          error: (err: Error) => {
            console.error('Erro ao criar jogador', err);
            this.statusMessage = 'Erro ao criar jogador.';
          }
        });
      }
    },
    error: (err) => console.error('Erro ao verificar jogadores', err)
  });
}
}