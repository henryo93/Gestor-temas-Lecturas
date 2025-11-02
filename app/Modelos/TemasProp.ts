import { Tema } from './tema';

export interface TemasProp {
  temas: Tema[];
  establecerTemas: (temas: Tema[]) => void;
  alternarInteresante: (id: number) => void;
}