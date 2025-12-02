import React from 'react';
import type { Exercise } from '../types';
import TrashIcon from './icons/TrashIcon';

interface ExerciseItemProps {
  exercise: Exercise;
  onUpdate: (id: string, field: keyof Exercise, value: string) => void;
  onRemove: (id:string) => void;
}

const ExerciseItem: React.FC<ExerciseItemProps> = ({ exercise, onUpdate, onRemove }) => {
    const handleInputChange = <K extends keyof Exercise,>(field: K, value: Exercise[K]) => {
        onUpdate(exercise.id, field, value as string);
    };

    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-md transition-all duration-300 hover:bg-gray-700/50 hover:shadow-teal-500/10">
            <div className="flex justify-between items-start">
                <div>
                    <h4 className="text-lg font-bold text-white mb-2">{exercise.name}</h4>
                    <span className="inline-block bg-teal-900 text-teal-300 text-xs font-semibold px-2.5 py-1 rounded-full">{exercise.muscleGroup}</span>
                </div>
                <button 
                    onClick={() => onRemove(exercise.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors duration-200 p-1"
                    aria-label={`Remover ${exercise.name}`}
                >
                    <TrashIcon />
                </button>
            </div>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex flex-col">
                    <label className="text-xs text-gray-400 mb-1">Séries</label>
                    <input 
                        type="text"
                        value={exercise.sets}
                        onChange={(e) => handleInputChange('sets', e.target.value)}
                        placeholder="3"
                        className="w-full bg-gray-700 text-white rounded-md p-2 text-sm border border-transparent focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                </div>
                <div className="flex flex-col">
                    <label className="text-xs text-gray-400 mb-1">Reps</label>
                     <input 
                        type="text"
                        value={exercise.reps}
                        onChange={(e) => handleInputChange('reps', e.target.value)}
                        placeholder="10"
                        className="w-full bg-gray-700 text-white rounded-md p-2 text-sm border border-transparent focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                </div>
                 <div className="flex flex-col">
                    <label className="text-xs text-gray-400 mb-1">Peso (kg)</label>
                     <input 
                        type="text"
                        value={exercise.weight}
                        onChange={(e) => handleInputChange('weight', e.target.value)}
                        placeholder="80"
                        className="w-full bg-gray-700 text-white rounded-md p-2 text-sm border border-transparent focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                </div>
                 <div className="flex flex-col">
                    <label className="text-xs text-gray-400 mb-1">Descanso (s)</label>
                     <input 
                        type="text"
                        value={exercise.rest}
                        onChange={(e) => handleInputChange('rest', e.target.value)}
                        placeholder="60"
                        className="w-full bg-gray-700 text-white rounded-md p-2 text-sm border border-transparent focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                </div>
            </div>
            <div className="mt-4">
                <label className="text-xs text-gray-400 mb-1 block">Observações</label>
                <textarea
                    value={exercise.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    placeholder="Ex: Fazer com pegada supinada..."
                    rows={2}
                    className="w-full bg-gray-700 text-white rounded-md p-2 text-sm border border-transparent focus:outline-none focus:ring-2 focus:ring-teal-500 resize-y"
                />
            </div>
        </div>
    );
};

export default ExerciseItem;