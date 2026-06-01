export class Player {
  id?: string;
  name: string;
  position: string;
  number: number;
  teamId: string;
  isStartingXI: boolean;
  fotoUrl: string;
  birthDate: string;
  club: string;
  caps: number;
  goals: number;

  constructor(dadosParciais?: Partial<Player>) {
    this.id = dadosParciais?.id;
    this.name = dadosParciais?.name || '';
    this.position = dadosParciais?.position || '';
    this.number = dadosParciais?.number || 0;
    this.teamId = dadosParciais?.teamId || '';
    this.isStartingXI = dadosParciais?.isStartingXI || false;
    this.fotoUrl = dadosParciais?.fotoUrl || '';
    this.birthDate = dadosParciais?.birthDate || '';
    this.club = dadosParciais?.club || '';
    this.caps = dadosParciais?.caps || 0;
    this.goals = dadosParciais?.goals || 0;
  }
}