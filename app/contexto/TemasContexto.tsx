'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Tema } from '../Modelos/tema';
import { TemasProp } from '../Modelos/TemasProp';


const TemasContexto = createContext<TemasProp | undefined>(undefined);

export function ProveedorTemas({ children }: { children: ReactNode }) {
  const [temas, setTemas] = useState<Tema[]>([]);

  const establecerTemas = (nuevosTemas: Tema[]) => {
    setTemas(nuevosTemas);
  };

  const alternarInteresante = (id: number) => {
    setTemas(temasActuales =>
      temasActuales.map(tema =>
        tema.id === id
          ? { ...tema, interesante: !tema.interesante }
          : tema
      )
    );
  };

  return (
    <TemasContexto.Provider value={{ temas, establecerTemas, alternarInteresante }}>
      {children}
    </TemasContexto.Provider>
  );
}

export function usarTemas() {
  const contexto = useContext(TemasContexto);
  if (contexto === undefined) {
    throw new Error('usarTemas debe ser usado dentro de un ProveedorTemas');
  }
  return contexto;
}