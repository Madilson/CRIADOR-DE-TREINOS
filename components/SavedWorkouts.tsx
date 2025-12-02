
import React from 'react';
import type { Workout } from '../types';
import TrashIcon from './icons/TrashIcon';

interface SavedWorkoutsProps {
    workouts: Workout[];
    currentWorkoutId: string;
    onLoad: (workoutId: string) => void;
    onDelete: (workoutId: string) => void;
}

const SavedWorkouts: React.FC<SavedWorkoutsProps> = ({ workouts, currentWorkoutId, onLoad, onDelete }) => {
    return (
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4">Meus Treinos</h3>
            {workouts.length > 0 ? (
                <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
                    {workouts.map(workout => {
                        const isActive = workout.id === currentWorkoutId;
                        return (
                            <li key={workout.id} className={`p-3 rounded-md flex justify-between items-center transition-colors duration-200 ${isActive ? 'bg-teal-900/50' : 'bg-gray-700/50 hover:bg-gray-700'}`}>
                                <span className={`font-medium truncate ${isActive ? 'text-teal-300' : 'text-white'}`} title={workout.title}>{workout.title}</span>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <button
                                        onClick={() => onLoad(workout.id)}
                                        className="text-teal-400 hover:text-teal-300 font-semibold text-sm transition-colors"
                                        aria-label={`Carregar ${workout.title}`}
                                    >
                                        Carregar
                                    </button>
                                    <button
                                        onClick={() => { if(window.confirm(`Tem certeza que deseja excluir "${workout.title}"?`)) onDelete(workout.id) }}
                                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                        aria-label={`Excluir ${workout.title}`}
                                    >
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            ) : (
                <div className="text-center py-6 border-2 border-dashed border-gray-700 rounded-lg">
                    <p className="text-gray-400">Nenhum treino salvo.</p>
                    <p className="text-gray-500 text-sm mt-1">Salve seu primeiro treino para vê-lo aqui.</p>
                </div>
            )}
        </div>
    );
}

export default SavedWorkouts;
