
export interface Question {
  id: number;
  cat: string;
  q: string;
}

export type ViewState = 'START' | 'QUIZ' | 'FINISH' | 'REPORT';

export interface AnswerMap {
  [key: number]: string;
}
