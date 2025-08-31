
export enum Sender {
  User = 'USER',
  Gemini = 'GEMINI',
  System = 'SYSTEM',
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
}
