
import React, { useState } from 'react';
import type { Student } from '../types';
import TrashIcon from './icons/TrashIcon';
import PlusIcon from './icons/PlusIcon';

interface StudentManagerProps {
    students: Student[];
    selectedStudentId: string | null;
    onAddStudent: (name: string) => void;
    onSelectStudent: (student: Student) => void;
    onDeleteStudent: (studentId: string) => void;
}

const StudentManager: React.FC<StudentManagerProps> = ({ students, selectedStudentId, onAddStudent, onSelectStudent, onDeleteStudent }) => {
    const [newStudentName, setNewStudentName] = useState('');

    const handleAddStudent = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedName = newStudentName.trim();
        if (trimmedName) {
            onAddStudent(trimmedName);
            setNewStudentName('');
        }
    };

    return (
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4">Meus Alunos</h3>
            
            <form onSubmit={handleAddStudent} className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="Nome do novo aluno"
                    className="flex-grow bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-teal-500 focus:border-teal-500 p-2 text-sm"
                />
                <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-2 rounded-md transition duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
                    disabled={!newStudentName.trim()}
                    aria-label="Adicionar novo aluno"
                >
                    <PlusIcon className="w-5 h-5" />
                </button>
            </form>

            {students.length > 0 ? (
                <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
                    {students.map(student => {
                        const isSelected = student.id === selectedStudentId;
                        return (
                            <li 
                                key={student.id} 
                                className={`rounded-md flex justify-between items-center transition-all duration-200 cursor-pointer ${isSelected ? 'bg-teal-900/50 ring-2 ring-teal-500' : 'bg-gray-700/50 hover:bg-gray-700'}`}
                                onClick={() => onSelectStudent(student)}
                            >
                                <span className={`font-medium truncate p-3 ${isSelected ? 'text-teal-300' : 'text-white'}`} title={student.name}>{student.name}</span>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation(); // Prevent li onClick from firing
                                        if (window.confirm(`Tem certeza que deseja excluir "${student.name}"? Todos os treinos dele(a) serão perdidos.`)) {
                                            onDeleteStudent(student.id);
                                        }
                                    }}
                                    className="text-gray-400 hover:text-red-500 transition-colors p-2 mr-1 rounded-full hover:bg-red-500/10"
                                    aria-label={`Excluir ${student.name}`}
                                >
                                    <TrashIcon className="w-4 h-4" />
                                </button>
                            </li>
                        )
                    })}
                </ul>
            ) : (
                <div className="text-center py-6 border-2 border-dashed border-gray-700 rounded-lg">
                    <p className="text-gray-400">Nenhum aluno adicionado.</p>
                    <p className="text-gray-500 text-sm mt-1">Adicione seu primeiro aluno para começar.</p>
                </div>
            )}
        </div>
    );
};

export default StudentManager;
