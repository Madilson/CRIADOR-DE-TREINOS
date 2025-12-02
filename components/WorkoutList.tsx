
import React, { useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { Exercise, Workout } from '../types';
import ExerciseItem from './ExerciseItem';
import PrintIcon from './icons/PrintIcon';
import SaveIcon from './icons/SaveIcon';
import PlusIcon from './icons/PlusIcon';
import PrintableWorkout from './PrintableWorkout';

interface WorkoutListProps {
  workout: Workout;
  onTitleChange: (newTitle: string) => void;
  onUpdateExercise: (id: string, field: keyof Exercise, value: string) => void;
  onRemoveExercise: (id: string) => void;
  logo: string | null;
  onWarmupChange: (newWarmup: string) => void;
  onSave: () => void;
  onNew: () => void;
}

const WorkoutList: React.FC<WorkoutListProps> = ({ workout, onTitleChange, onUpdateExercise, onRemoveExercise, logo, onWarmupChange, onSave, onNew }) => {
  const [isPrinting, setIsPrinting] = useState(false);
  const printableContentRef = useRef<HTMLDivElement>(null);

  const handleGeneratePdf = async () => {
    setIsPrinting(true);

    setTimeout(async () => {
      const elementToPrint = printableContentRef.current;
      if (!elementToPrint) {
        console.error("Elemento imprimível não encontrado.");
        setIsPrinting(false);
        return;
      }

      try {
        const canvas = await html2canvas(elementToPrint, {
          scale: 2, 
          backgroundColor: '#1f2937'
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4',
        });
        
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`${workout.title.replace(/ /g, '-')}.pdf`);
      } catch (error) {
        console.error("Falha ao gerar PDF", error);
        alert("Ocorreu um erro ao gerar o PDF. Por favor, tente novamente.");
      } finally {
        setIsPrinting(false);
      }
    }, 200);
  };

  return (
    <>
      {isPrinting && (
        <div style={{ position: 'absolute', left: '-9999px', top: 0 }}>
          <PrintableWorkout ref={printableContentRef} workout={workout.exercises} workoutTitle={workout.title} logo={logo} warmup={workout.warmup} />
        </div>
      )}

      <div className="bg-gray-800/50 p-6 rounded-lg shadow-inner h-full">
        <div className="mb-6">
          <label className="text-lg font-semibold text-white mb-2 block">Aquecimento</label>
          <textarea
            value={workout.warmup}
            onChange={(e) => onWarmupChange(e.target.value)}
            placeholder="Descreva sua rotina de aquecimento aqui...&#10;Ex: 5 min de esteira&#10;Mobilidade articular..."
            rows={4}
            className="w-full bg-gray-700 text-white rounded-md p-3 text-sm border border-transparent focus:outline-none focus:ring-2 focus:ring-teal-500 resize-y"
          />
        </div>

        <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
          <input
            type="text"
            value={workout.title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Nome do Treino"
            className="bg-transparent text-2xl font-bold text-white focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-md px-2 py-1 -ml-2 w-full sm:w-auto flex-grow"
            aria-label="Título do treino"
          />
          <div className="flex items-center gap-2 flex-shrink-0">
             <button
              onClick={onNew}
              className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-md transition duration-300"
            >
              <PlusIcon className="w-5 h-5" />
              Novo
            </button>
            <button
              onClick={onSave}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition duration-300"
            >
              <SaveIcon className="w-5 h-5" />
              Salvar
            </button>
            <button
              onClick={handleGeneratePdf}
              disabled={workout.exercises.length === 0 || isPrinting}
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
              aria-live="polite"
            >
              <PrintIcon className="w-5 h-5" />
              {isPrinting ? 'Gerando...' : 'PDF'}
            </button>
          </div>
        </div>

        {workout.exercises.length === 0 ? (
          <div className="text-center py-10 border-2 border-dashed border-gray-700 rounded-lg">
            <p className="text-gray-400">Nenhum exercício adicionado ainda.</p>
            <p className="text-gray-500 text-sm mt-2">Use a busca para começar a montar seu treino.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {workout.exercises.map((exercise) => (
              <ExerciseItem
                key={exercise.id}
                exercise={exercise}
                onUpdate={onUpdateExercise}
                onRemove={onRemoveExercise}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default WorkoutList;
