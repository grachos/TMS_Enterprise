export function LoadingScreen() {
  return (
    <div className="flex h-full min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="loading-spinner h-10 w-10 border-[3px]" />
        <p className="animate-pulse text-sm text-surface-500">
          Cargando...
        </p>
      </div>
    </div>
  );
}
