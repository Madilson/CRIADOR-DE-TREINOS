import React from 'react';
import type { Exercise } from '../types';

interface PrintableWorkoutProps {
  workout: Exercise[];
  workoutTitle: string;
  logo: string | null;
  warmup: string;
}

const PrintableWorkout = React.forwardRef<HTMLDivElement, PrintableWorkoutProps>(({ workout, workoutTitle, logo, warmup }, ref) => {
  return (
    <div 
      ref={ref} 
      className="p-8 bg-gray-800 text-gray-100 flex flex-col" 
      // A4 ratio (297/210 ≈ 1.414). Width 800px * 1.414 ≈ 1131px height.
      style={{ width: '800px', minHeight: '1131px' }}
    >
      <div className="flex flex-col items-center mb-6 border-b border-gray-700 pb-4">
        {logo && (
          <div className="mb-4">
            <img src={logo} alt="Logo" className="max-h-24 w-auto" />
          </div>
        )}
        <h1 className="text-4xl font-bold text-teal-400 text-center">{workoutTitle}</h1>
      </div>

      <div className="flex-grow">
        {warmup && (
          <div className="mb-6 bg-gray-900/50 rounded-lg p-4">
              <h2 className="text-2xl font-semibold text-white mb-3">Aquecimento</h2>
              <p className="text-gray-200 whitespace-pre-wrap">{warmup}</p>
          </div>
        )}

        <div className="bg-gray-900/50 rounded-lg p-4">
          <div className="grid grid-cols-6 gap-4 font-bold border-b border-gray-700 pb-3 mb-3 text-gray-300 uppercase text-sm">
            <div className="col-span-2">Exercício</div>
            <div className="text-center">Séries</div>
            <div className="text-center">Reps</div>
            <div className="text-center">Peso (kg)</div>
            <div className="text-center">Descanso (s)</div>
          </div>
          <div className="space-y-3">
              {workout.map(ex => (
                <div key={ex.id} className="border-b border-gray-700/50 py-3 last:border-b-0">
                  <div className="grid grid-cols-6 gap-4 items-center text-base">
                      <div className="col-span-2">
                          <p className="font-semibold text-white">{ex.name}</p>
                          <p className="text-sm text-teal-500">{ex.muscleGroup}</p>
                      </div>
                      <div className="text-center text-lg">{ex.sets || '-'}</div>
                      <div className="text-center text-lg">{ex.reps || '-'}</div>
                      <div className="text-center text-lg">{ex.weight || '-'}</div>
                      <div className="text-center text-lg">{ex.rest || '-'}</div>
                  </div>
                  {ex.notes && (
                      <div className="mt-2 pl-2 col-span-6">
                          <p className="text-xs text-gray-400 uppercase font-semibold">Observações:</p>
                          <p className="text-sm text-gray-200 whitespace-pre-wrap">{ex.notes}</p>
                      </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
      
      <p className="text-center text-sm text-gray-500 mt-8">Gerado por Criador de Treinos Inteligente</p>
    </div>
  );
});

export default PrintableWorkout;
