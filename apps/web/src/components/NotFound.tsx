import { Button } from '@regex-to-mermaid/base-ui/components/button';
import { Link } from '@tanstack/react-router';

const NOT_FOUND_REGEX = String.raw`/^(?<code>[1-5]\d{2}) (?<status>\w[\w\s'-]*?\w)$/i`;

export function NotFound() {
  return (
    <div
      className="flex min-h-full flex-1 flex-col items-center justify-center bg-linear-to-b from-background to-muted/50 px-4 py-16"
      data-testid="not-found"
    >
      <div className="flex flex-col items-center gap-4">
        <p className="text-xl font-bold">
          <code>{NOT_FOUND_REGEX}</code>
        </p>
        <p>matched</p>
        <h1 className="text-6xl font-bold">404 Not Found</h1>
        <p className="mt-4 max-w-md text-center text-lg text-muted-foreground">
          Oops! The page you&apos;re looking for doesn&apos;t exist. It might have been moved or
          deleted.
        </p>
        <Button
          variant="outline"
          size="lg"
          className="mt-6"
          nativeButton={false}
          render={<Link to="/" />}
        >
          Go to Homepage
        </Button>
      </div>
    </div>
  );
}
