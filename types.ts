
export enum AppStep {
  IDLE = 'IDLE',
  SHOWING_ROSE = 'SHOWING_ROSE',
  DRAWING_HEART = 'DRAWING_HEART'
}

export interface Point {
  x: number;
  y: number;
  char: string;
}
