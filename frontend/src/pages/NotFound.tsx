import { Button } from '../components/ui/Button';

export function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-zinc-950 px-4 text-center">
      <p className="font-display bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-8xl font-bold text-transparent">
        404
      </p>
      <h1 className="mt-4 font-display text-2xl font-bold text-white">Page not found</h1>
      <p className="mt-2 max-w-md text-zinc-400">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Button to="/" className="mt-8">
        Back to home
      </Button>
    </div>
  );
}