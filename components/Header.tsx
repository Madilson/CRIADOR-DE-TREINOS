import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 sm:px-6 lg:px-8 border-b border-gray-700">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
         <div className="flex items-center gap-4">
            <div className="bg-teal-500 p-2 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.59V15H9v-2h2v-1.59c0-1.71 1.04-2.65 2.58-2.82l.52-.06v1.98h-.6c-.66 0-1.1.22-1.1.84V13h2l-.5 2h-1.5v2.59h-2z" opacity=".3"/><path d="M12.58 8.53c.11 0 .21.01.32.02l.14.01-.01-.02c1.45.16 2.57 1.11 2.57 2.82V13h1.5l.5-2h-2v-1.59c0-.62.44-1.24 1.1-1.24h.6V6.53l-.52.06C14.72 6.74 13.68 7.68 13.68 9.4v.19H12v2h1.68v-2.06c0-.52-.48-.81-1.1-.81zM11 15h2v2.59c0 .55-.45 1-1 1s-1-.45-1-1V15zm-2-2v-2h2v2H9z"/>
                </svg>
            </div>
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Criador de Treinos Inteligente</h1>
                <p className="text-gray-400 mt-1">Gerencie treinos de forma fácil e inteligente</p>
            </div>
         </div>
      </div>
    </header>
  );
};

export default Header;
