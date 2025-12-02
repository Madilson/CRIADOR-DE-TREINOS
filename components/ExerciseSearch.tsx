import React, { useState, useEffect, useCallback } from 'react';
import type { SuggestedExercise } from '../types';
import { fetchExercises } from '../services/geminiService';
import SearchIcon from './icons/SearchIcon';
import PlusIcon from './icons/PlusIcon';

interface ExerciseSearchProps {
  onAddExercise: (exercise: SuggestedExercise) => void;
}

const ExerciseSearch: React.FC<ExerciseSearchProps> = ({ onAddExercise }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SuggestedExercise[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (searchQuery: string) => {
    if (searchQuery.length < 3) {
      setSuggestions([]);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const results = await fetchExercises(searchQuery);
      setSuggestions(results);
    } catch (err) {
      setError('Falha ao buscar exercícios. Tente novamente.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      search(query);
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [query, search]);

  const handleAdd = (exercise: SuggestedExercise) => {
    onAddExercise(exercise);
    setQuery('');
    setSuggestions([]);
  }

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg mb-8">
      <h3 className="text-xl font-semibold text-white mb-4">Adicionar Exercício</h3>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <SearchIcon className="text-gray-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ex: 'peito', 'puxada', 'rosca direta'"
          className="block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-teal-500 focus:border-teal-500 pl-10 p-3"
        />
      </div>

      <div className="mt-4 min-h-[16rem]">
        {isLoading && <div className="text-center text-gray-400 py-4">Buscando...</div>}
        {error && <div className="text-center text-red-500 py-4">{error}</div>}
        {!isLoading && !error && suggestions.length > 0 && (
          <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
            {suggestions.map((exercise, index) => (
              <li
                key={`${exercise.name}-${index}`}
                className="flex justify-between items-center bg-gray-700/50 p-3 rounded-md"
              >
                <div>
                  <p className="font-medium text-white mb-1">{exercise.name}</p>
                  <span className="inline-block bg-gray-600 text-gray-300 text-xs font-semibold px-2 py-0.5 rounded-full">{exercise.muscleGroup}</span>
                </div>
                <button
                  onClick={() => handleAdd(exercise)}
                  className="bg-teal-600 hover:bg-teal-700 text-white p-2 rounded-full transition-colors duration-200"
                  aria-label={`Adicionar ${exercise.name}`}
                >
                  <PlusIcon className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
         {!isLoading && query.length > 2 && suggestions.length === 0 && (
            <div className="text-center text-gray-500 py-4">Nenhum resultado encontrado.</div>
         )}
      </div>
    </div>
  );
};

export default ExerciseSearch;