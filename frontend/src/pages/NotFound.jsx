import { useNavigate } from 'react-router-dom';
import { FileQuestion, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center">
      <FileQuestion className="mb-4 h-16 w-16 text-surface-300 dark:text-surface-600" />
      <h1 className="mb-2 text-4xl font-bold text-surface-800 dark:text-surface-200">
        404
      </h1>
      <p className="mb-8 text-surface-500">
        La página que buscas no existe
      </p>
      <button onClick={() => navigate('/dashboard')} className="btn-primary">
        <ArrowLeft className="h-4 w-4" />
        Volver al Dashboard
      </button>
    </div>
  );
}
