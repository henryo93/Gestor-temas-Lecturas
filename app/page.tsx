'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { usarTemas } from './contexto/TemasContexto';
import { Tema } from './Modelos/tema';

export default function PaginaInicio() {
  const enrutador = useRouter();
  const { temas, establecerTemas, alternarInteresante } = usarTemas();
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    if (temas.length === 0 && !cargado) {
      const temasIniciales: Tema[] = [
        { id: 1, titulo: 'Inteligencia Artificial', interesante: false },
        { id: 2, titulo: 'Desarrollo Web', interesante: false },
        { id: 3, titulo: 'Bases de Datos', interesante: false },
        { id: 4, titulo: 'Arquitectura de Software', interesante: false },
        { id: 5, titulo: 'Seguridad Informática', interesante: false },
        { id: 6, titulo: 'DevOps', interesante: false },
        { id: 7, titulo: 'Programación Funcional', interesante: false },
        { id: 8, titulo: 'Computación en la Nube', interesante: false },
        { id: 9, titulo: 'Blockchain', interesante: false },
        { id: 10, titulo: 'Internet de las Cosas', interesante: false },
        { id: 11, titulo: 'Diseño UX/UI', interesante: false },
        { id: 12, titulo: 'Testing de Software', interesante: false },
        { id: 13, titulo: 'APIs Modernas', interesante: false },
        { id: 14, titulo: 'Contenedores', interesante: false },
        { id: 15, titulo: 'Análisis de Datos', interesante: false },
        { id: 16, titulo: 'Desarrollo Móvil', interesante: false },
        { id: 17, titulo: 'Python', interesante: false },
        { id: 18, titulo: 'Metodologías Ágiles', interesante: false },
        { id: 19, titulo: 'Sistemas Distribuidos', interesante: false },
        { id: 20, titulo: 'Realidad Virtual', interesante: false },
      ];
      
      establecerTemas(temasIniciales);
      setCargado(true);
    }
  }, [temas.length, cargado, establecerTemas]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white border-4 border-gray-800 p-8 w-full max-w-2xl">
        <h1 className="text-3xl text-gray-700 text-center mb-8">Pantalla Principal</h1>
        
        <div className="space-y-4 mb-8">
          {temas.map((tema) => (
            <div key={tema.id} className="flex items-center gap-4">
              <div className={`flex-1 border-2 p-4 ${tema.interesante ? 'bg-yellow-100 border-yellow-600' : 'bg-gray-100 border-gray-400'}`}>
                <p className="text-gray-700 text-lg">{tema.titulo}</p>
              </div>
              <button
                onClick={() => alternarInteresante(tema.id)}
                className="bg-blue-200 border-2 border-blue-400 px-6 py-3 text-gray-700 text-lg"
              >
                Interesante
              </button>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => enrutador.push('/interesantes')}
            className="bg-blue-200 border-2 border-blue-400 px-8 py-4 text-gray-700 text-lg"
          >
            Visualizar temas interesantes
          </button>
        </div>
      </div>
    </div>
  );
}