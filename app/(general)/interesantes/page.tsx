'use client';

import { useRouter } from 'next/navigation';
import { usarTemas } from '../../contexto/TemasContexto';

export default function PaginaInteresantes() {
  const enrutador = useRouter();
  const { temas } = usarTemas();

  const temasInteresantes = temas.filter(tema => tema.interesante);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white border-4 border-gray-800 p-8 w-full max-w-2xl">
        <h1 className="text-3xl text-gray-700 text-center mb-12">Pantalla Interesantes</h1>
        
        {temasInteresantes.length === 0 ? (
          <p className="text-center text-gray-600 text-xl mb-12">No hay temas interesantes seleccionados</p>
        ) : (
          <div className="space-y-4 mb-12 flex flex-col items-center">
            {temasInteresantes.map((tema) => (
              <div 
                key={tema.id} 
                className="bg-yellow-100 border-2 border-yellow-600 p-4 w-96"
              >
                <p className="text-gray-700 text-lg text-center">{tema.titulo}</p>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-center">
          <button
            onClick={() => enrutador.push('/')}
            className="bg-blue-200 border-2 border-blue-400 px-8 py-4 text-gray-700 text-lg"
          >
            Volver
          </button>
        </div>
      </div>
    </div>
  );
}