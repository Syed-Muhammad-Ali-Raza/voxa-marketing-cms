import { Button } from '../components/ui/Button';
import { useSeo } from '../hooks/useSeo';

export function NotFound() {
  useSeo({
    title: 'Page Not Found',
    description: 'The page you were looking for could not be found on the Voxa site.',
    robots: 'noindex,follow',
  });

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-paper px-4 text-center">
      <p className="border-b border-line pb-6 font-mono text-[7rem] font-semibold leading-none tracking-[-0.06em] text-navy sm:text-[9rem]">
        404
      </p>
      <h1 className="display mt-6 text-2xl">Page not found</h1>
      <p className="mt-2 max-w-md leading-relaxed text-muted">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Button to="/" className="mt-8">
        Back to home
      </Button>
    </div>
  );
}
