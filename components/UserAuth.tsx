import React from 'react';
import { addTeacher } from '../services/storageService';
import GoogleIcon from './icons/GoogleIcon';

interface UserAuthProps {
  onLogin: (username: string) => void;
}

const UserAuth: React.FC<UserAuthProps> = ({ onLogin }) => {

  const handleGoogleLogin = () => {
    // This is a simulation of Google Login for this environment.
    // In a real app, you'd use an OAuth library.
    const name = window.prompt("Simulação de Login Google:\nPor favor, digite seu nome de professor:");
    if (name && name.trim()) {
      const trimmedName = name.trim();
      // Ensure the teacher exists in our system.
      addTeacher(trimmedName);
      // Log in the user.
      onLogin(trimmedName);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-gray-800 p-8 rounded-lg shadow-2xl w-full max-w-md text-white border border-gray-700">
            <div className="text-center mb-8">
                <div className="bg-teal-500 p-3 rounded-lg inline-block mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.59V15H9v-2h2v-1.59c0-1.71 1.04-2.65 2.58-2.82l.52-.06v1.98h-.6c-.66 0-1.1.22-1.1.84V13h2l-.5 2h-1.5v2.59h-2z" opacity=".3"/><path d="M12.58 8.53c.11 0 .21.01.32.02l.14.01-.01-.02c1.45.16 2.57 1.11 2.57 2.82V13h1.5l.5-2h-2v-1.59c0-.62.44-1.24 1.1-1.24h.6V6.53l-.52.06C14.72 6.74 13.68 7.68 13.68 9.4v.19H12v2h1.68v-2.06c0-.52-.48-.81-1.1-.81zM11 15h2v2.59c0 .55-.45 1-1 1s-1-.45-1-1V15zm-2-2v-2h2v2H9z"/>
                    </svg>
                </div>
                <h1 className="text-3xl font-bold text-center text-teal-400">Painel do Professor</h1>
                <p className="text-gray-400 mt-2">Acesse para gerenciar seus alunos e treinos.</p>
            </div>
            
            <button 
                onClick={handleGoogleLogin}
                className="w-full bg-white text-gray-700 font-semibold py-3 px-4 rounded-md shadow-md hover:bg-gray-200 transition duration-300 flex items-center justify-center gap-3"
            >
                <GoogleIcon />
                Entrar com Google
            </button>
             <p className="text-xs text-gray-500 mt-4 text-center">
                Isso simulará um login com o Google. Seu nome será usado para criar seu perfil de professor.
            </p>
        </div>
    </div>
  );
};

export default UserAuth;
