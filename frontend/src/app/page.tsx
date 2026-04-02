'use client';

import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-background">
      <main className="flex flex-col items-center gap-8 px-6 py-24 text-center">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary" />
          <h1 className="text-4xl font-bold tracking-tight">GreenUIT</h1>
        </div>

        <p className="max-w-md text-lg text-muted-foreground">
          Full-stack application powered by Next.js, NestJS, and PostgreSQL.
        </p>

        <div className="flex gap-4">
          <Button size="lg">Get Started</Button>
          <Button size="lg" variant="outline">
            Documentation
          </Button>
        </div>
      </main>
    </div>
  );
}
