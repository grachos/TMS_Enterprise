import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Ingresa tu correo electrónico');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSent(true);
      toast.success('Instrucciones enviadas a tu correo');
    } catch {
      toast.error('Error al enviar instrucciones');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Link
        to="/login"
        className="mb-6 inline-flex items-center gap-1 text-sm text-surface-500 hover:text-surface-700 dark:hover:text-surface-300"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al inicio de sesión
      </Link>

      <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-100">
        Recuperar Contraseña
      </h2>
      <p className="mt-1 text-sm text-surface-500">
        {sent
          ? 'Revisa tu bandeja de entrada para continuar'
          : 'Te enviaremos instrucciones para restablecer tu contraseña'}
      </p>

      {!sent ? (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="label">
              Correo Electrónico
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              placeholder="usuario@ejemplo.com"
              autoFocus
            />
          </div>

          <button type="submit" disabled={isLoading} className="btn-primary w-full">
            {isLoading ? (
              <>
                <div className="loading-spinner h-4 w-4 border-white/30 border-t-white" />
                Enviando...
              </>
            ) : (
              <>
                <Mail className="h-4 w-4" />
                Enviar Instrucciones
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="mt-8 rounded-xl bg-success-50 p-6 text-center dark:bg-success-900/10">
          <Mail className="mx-auto mb-3 h-12 w-12 text-success-500" />
          <p className="text-sm text-success-800 dark:text-success-300">
            Hemos enviado las instrucciones a <strong>{email}</strong>
          </p>
          <p className="mt-2 text-xs text-success-600 dark:text-success-400">
            Si no recibes el correo, verifica tu bandeja de spam
          </p>
        </div>
      )}
    </div>
  );
}
