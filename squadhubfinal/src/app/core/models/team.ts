export class Team {
  id?: string;
  country: string;
  confederation: string;
  coach: string;
  fifaRanking: number;
  flagUrl: string;

  constructor(dadosParciais?: Partial<Team>) {
    this.id = dadosParciais?.id;
    this.country = dadosParciais?.country || '';
    this.confederation = dadosParciais?.confederation || '';
    this.coach = dadosParciais?.coach || '';
    this.fifaRanking = dadosParciais?.fifaRanking || 0;
    this.flagUrl = dadosParciais?.flagUrl || '';
  }
}