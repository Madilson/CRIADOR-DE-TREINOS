
import React, { useState, useMemo } from 'react';

const OneRmCalculator: React.FC = () => {
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [oneRm, setOneRm] = useState<number | null>(null);

  const calculateOneRm = (e: React.FormEvent) => {
    e.preventDefault();
    const weightNum = parseFloat(weight);
    const repsNum = parseInt(reps, 10);

    if (weightNum > 0 && repsNum > 0 && repsNum < 12) {
      // Brzycki formula
      const rm = weightNum / (1.0278 - 0.0278 * repsNum);
      setOneRm(rm);
    } else {
      setOneRm(null);
    }
  };

  const percentageTable = useMemo(() => {
    if (!oneRm) return null;

    const percentages = [100, 95, 90, 85, 80, 75, 70, 65, 60, 55, 50];
    return percentages.map(p => ({
      percentage: `${p}%`,
      weight: (oneRm * (p / 100)).toFixed(1),
    }));
  }, [oneRm]);

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-semibold text-white mb-4">Calculadora de 1RM</h3>
      <form onSubmit={calculateOneRm} className="space-y-4">
        <div>
          <label htmlFor="weight" className="block text-sm font-medium text-gray-300">
            Peso (kg)
          </label>
          <input
            type="number"
            id="weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Ex: 80"
            className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-teal-500 focus:border-teal-500 sm:text-sm p-2"
          />
        </div>
        <div>
          <label htmlFor="reps" className="block text-sm font-medium text-gray-300">
            Repetições (1-11)
          </label>
          <input
            type="number"
            id="reps"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
            placeholder="Ex: 8"
            className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-teal-500 focus:border-teal-500 sm:text-sm p-2"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-md transition duration-300"
        >
          Calcular 1RM
        </button>
      </form>

      {oneRm && percentageTable && (
        <div className="mt-6">
          <h4 className="text-lg font-semibold text-white">
            Seu 1RM estimado: <span className="text-teal-400">{oneRm.toFixed(1)} kg</span>
          </h4>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-gray-700/50">
                <tr>
                  <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Porcentagem
                  </th>
                  <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Peso (kg)
                  </th>
                </tr>
              </thead>
              <tbody className="bg-gray-800 divide-y divide-gray-700">
                {percentageTable.map((row) => (
                  <tr key={row.percentage}>
                    <td className="px-4 py-2 whitespace-nowrap text-sm font-medium text-white">{row.percentage}</td>
                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-300">{row.weight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default OneRmCalculator;
