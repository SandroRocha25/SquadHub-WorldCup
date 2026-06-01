import { Component, OnInit, signal, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
  IonSpinner, IonItem, IonLabel, IonList, IonBadge, IonBackButton } from '@ionic/angular/standalone';
import { Player } from '../../../core/models/player';
import { PlayerService } from '../../../core/services/player';
import { AgePipe } from '../../../core/pipes/age-pipe';

@Component({
  selector: 'app-player-detail',
  standalone: true,
  imports: [
    RouterLink, AgePipe,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonButtons,
    IonSpinner, IonItem, IonLabel, IonList, IonBadge, IonBackButton
  ],
  templateUrl: './player-detail.page.html',
  styleUrls: ['./player-detail.page.scss']
})
export class PlayerDetailPage implements OnInit {
  player = signal<Player | null>(null);

  constructor(
    private route: ActivatedRoute,
    private playerService: PlayerService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.playerService.getPlayerById(id).subscribe({
        next: (data) => {
          this.player.set(data);
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Erro ao buscar jogador:', err)
      });
    }
  }
}