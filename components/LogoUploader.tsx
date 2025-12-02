import React, { useRef } from 'react';
import UploadIcon from './icons/UploadIcon';
import TrashIcon from './icons/TrashIcon';

interface LogoUploaderProps {
  logo: string | null;
  onLogoChange: (logo: string | null) => void;
}

const LogoUploader: React.FC<LogoUploaderProps> = ({ logo, onLogoChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onLogoChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-semibold text-white mb-4">Logo da Marca</h3>
      {logo ? (
        <div className="flex flex-col items-center gap-4">
          <div className="p-2 border-2 border-dashed border-gray-600 rounded-lg">
            <img src={logo} alt="Logo" className="max-h-24 w-auto rounded" />
          </div>
          <button
            onClick={() => onLogoChange(null)}
            className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition duration-300"
          >
            <TrashIcon className="w-4 h-4" />
            Remover Logo
          </button>
        </div>
      ) : (
        <button
          onClick={triggerFileInput}
          className="w-full flex flex-col items-center justify-center gap-2 py-6 border-2 border-dashed border-gray-600 hover:border-teal-500 rounded-lg text-gray-400 hover:text-teal-400 transition-colors duration-300"
        >
          <UploadIcon className="w-8 h-8" />
          <span className="text-sm font-medium">Clique para carregar</span>
          <span className="text-xs">PNG, JPG, SVG</span>
        </button>
      )}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/svg+xml"
      />
    </div>
  );
};

export default LogoUploader;