import React, { useState, useEffect } from 'react';
import type { Exercise, SuggestedExercise, Workout, Student } from './types';
import Header from './components/Header';
import ExerciseSearch from './components/ExerciseSearch';
import WorkoutList from './components/WorkoutList';
import OneRmCalculator from './components/OneRmCalculator';
import LogoUploader from './components/LogoUploader';
import SavedWorkouts from './components/SavedWorkouts';
import StudentManager from './components/StudentManager';
import UserGroupIcon from './components/icons/UserGroupIcon';
import { getStudents, addStudent, deleteStudent, getWorkouts, saveWorkout, deleteWorkout } from './services/storageService';

const createNewWorkout = (): Workout => ({
  id: '', 
  title: 'Novo Treino',
  warmup: '',
  exercises: [],
});

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [savedWorkouts, setSavedWorkouts] = useState<Workout[]>([]);
  const [currentWorkout, setCurrentWorkout] = useState<Workout>(createNewWorkout());
  const [logo, setLogo] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('panel');

  useEffect(() => {
    const allStudents = getStudents();
    setStudents(allStudents);
  }, []);

  const handleAddStudent = (studentName: string) => {
    const newStudent = addStudent(studentName);
    setStudents(prev => [...prev, newStudent]);
    handleSelectStudent(newStudent);
  };

  const handleDeleteStudent = (studentId: string) => {
    deleteStudent(studentId);
    setStudents(prev => prev.filter(s => s.id !== studentId));
    if (selectedStudent?.id === studentId) {
      setSelectedStudent(null);
      setSavedWorkouts([]);
      setCurrentWorkout(createNewWorkout());
      setActiveTab('panel');
    }
  };

  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
    const studentWorkouts = getWorkouts(student.id);
    setSavedWorkouts(studentWorkouts);
    setCurrentWorkout(createNewWorkout());
    setActiveTab('workout');
  };

  const handleNewWorkout = () => {
    setCurrentWorkout(createNewWorkout());
  };
  
  const handleSaveWorkout = () => {
    if (!selectedStudent) {
        alert("Por favor, selecione um aluno para salvar o treino.");
        return;
    }
    if (!currentWorkout.title.trim()) {
      alert("Por favor, dê um nome ao seu treino.");
      return;
    }

    const saved = saveWorkout(selectedStudent.id, currentWorkout);
    setCurrentWorkout(saved);
    setSavedWorkouts(getWorkouts(selectedStudent.id));
    
    const saveButton = document.querySelector('button:has(svg > path[d^="M3 16.5"])');
    if (saveButton) {
      const originalText = saveButton.innerHTML;
      saveButton.innerHTML = 'Salvo!';
      setTimeout(() => {
        saveButton.innerHTML = originalText;
      }, 1500);
    }
  };
  
  const handleLoadWorkout = (workoutId: string) => {
    const workoutToLoad = savedWorkouts.find(w => w.id === workoutId);
    if (workoutToLoad) {
      setCurrentWorkout(workoutToLoad);
      setActiveTab('workout');
    }
  };
  
  const handleDeleteWorkout = (workoutId: string) => {
    if (!selectedStudent) return;
    deleteWorkout(selectedStudent.id, workoutId);
    setSavedWorkouts(getWorkouts(selectedStudent.id));
    if (currentWorkout.id === workoutId) {
      handleNewWorkout();
    }
  };
  
  const handleAddExercise = (suggestedExercise: SuggestedExercise) => {
    const newExercise: Exercise = {
      id: crypto.randomUUID(),
      ...suggestedExercise,
      sets: '', reps: '', weight: '', rest: '', notes: '',
    };
    setCurrentWorkout(prev => ({
      ...prev,
      exercises: [...prev.exercises, newExercise]
    }));
  };
  
  const handleRemoveExercise = (exerciseId: string) => {
    setCurrentWorkout(prev => ({
      ...prev,
      exercises: prev.exercises.filter(ex => ex.id !== exerciseId)
    }));
  };
  
  const handleUpdateExercise = (exerciseId: string, field: keyof Exercise, value: string) => {
    setCurrentWorkout(prev => ({
      ...prev,
      exercises: prev.exercises.map(ex => 
        ex.id === exerciseId ? { ...ex, [field]: value } : ex
      )
    }));
  };

  const handleTitleChange = (newTitle: string) => {
    setCurrentWorkout(prev => ({ ...prev, title: newTitle }));
  };
  
  const handleWarmupChange = (newWarmup: string) => {
    setCurrentWorkout(prev => ({ ...prev, warmup: newWarmup }));
  };

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header />
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        
        {/* Mobile Tab Navigation */}
        <div className="mb-4 lg:hidden">
            <div className="flex border-b border-gray-700">
                <button 
                    onClick={() => setActiveTab('panel')}
                    className={`flex-1 py-3 text-center font-semibold transition-colors duration-200 ${activeTab === 'panel' ? 'text-teal-400 border-b-2 border-teal-400' : 'text-gray-400 hover:text-gray-300'}`}
                    aria-current={activeTab === 'panel'}
                >
                    Painel
                </button>
                <button 
                    onClick={() => setActiveTab('workout')}
                    className={`flex-1 py-3 text-center font-semibold transition-colors duration-200 ${activeTab === 'workout' ? 'text-teal-400 border-b-2 border-teal-400' : 'text-gray-400 hover:text-gray-300'}`}
                     aria-current={activeTab === 'workout'}
                >
                    Treino
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className={`lg:col-span-1 space-y-8 ${activeTab === 'panel' ? 'block' : 'hidden'} lg:block`}>
            <StudentManager 
              students={students}
              selectedStudentId={selectedStudent?.id || null}
              onAddStudent={handleAddStudent}
              onSelectStudent={handleSelectStudent}
              onDeleteStudent={handleDeleteStudent}
            />
            <ExerciseSearch onAddExercise={handleAddExercise} />
            {selectedStudent && (
              <SavedWorkouts 
                workouts={savedWorkouts} 
                currentWorkoutId={currentWorkout.id}
                onLoad={handleLoadWorkout} 
                onDelete={handleDeleteWorkout} />
            )}
            <LogoUploader logo={logo} onLogoChange={setLogo} />
            <OneRmCalculator />
          </div>
          <div className={`lg:col-span-2 ${activeTab === 'workout' ? 'block' : 'hidden'} lg:block`}>
            {selectedStudent ? (
                <WorkoutList 
                logo={logo}
                workout={currentWorkout}
                onTitleChange={handleTitleChange}
                onUpdateExercise={handleUpdateExercise} 
                onRemoveExercise={handleRemoveExercise}
                onWarmupChange={handleWarmupChange}
                onSave={handleSaveWorkout}
                onNew={handleNewWorkout}
                />
            ) : (
                <div className="bg-gray-800/50 p-6 rounded-lg shadow-inner h-full flex items-center justify-center min-h-[40rem]">
                    <div className="text-center">
                        <UserGroupIcon className="w-16 h-16 mx-auto text-gray-600" />
                        <h2 className="mt-4 text-xl font-semibold text-white">Selecione um Aluno</h2>
                        <p className="mt-1 text-gray-400">Para começar, adicione e selecione um aluno na lista à esquerda.</p>
                    </div>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;