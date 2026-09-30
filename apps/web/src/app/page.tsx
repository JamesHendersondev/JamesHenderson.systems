'use client';

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  HoldButton,
  Input,
} from '@acme/ui';
import * as React from 'react';

export default function HomePage() {
  const [submissionStatus, setSubmissionStatus] = React.useState<string>('IDLE');
  const [inputValue, setInputValue] = React.useState<string>('');

  const handleHoldComplete = () => {
    setSubmissionStatus('DISPATCHED');
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 p-6 md:p-12">
      <header className="flex flex-col gap-2 border-b border-(--color-border-default,#27272A) pb-6">
        <div className="flex items-center gap-3">
          <span className="inline-block h-3 w-3 rounded-full bg-(--color-status-success,#10B981) animate-pulse" />
          <h1 className="font-mono text-xl font-bold tracking-wider text-(--color-primary-signal,#2E5BFF)">
            SYS_JAMES_PORTFOLIO {/* PHASE_2_SHELL */}
          </h1>
        </div>
        <p className="font-mono text-xs text-(--color-text-muted,#888888)">
          [ STATUS: WORKSPACE_LINKED ] [ RUNTIME: NEXTJS_15_APP_ROUTER ]
        </p>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Card 1: Primitives Test */}
        <Card variant="default" hasNoise>
          <CardHeader>
            <CardTitle>Design System Primitives</CardTitle>
            <CardDescription>
              Testing @acme/ui variants, focus rings, and active states.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" size="sm">
                Primary SM
              </Button>
              <Button variant="secondary" size="sm">
                Secondary SM
              </Button>
              <Button variant="ghost" size="sm">
                Ghost SM
              </Button>
            </div>
            <Input
              label="TELEMETRY_IDENTIFIER"
              placeholder="e.g. MARCUS_VANCE"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              helperText="Reactive state sync verified."
            />
          </CardContent>
          <CardFooter>ACTIVE_INPUT: {inputValue ? inputValue : 'NULL'}</CardFooter>
        </Card>

        {/* Card 2: Hold-to-Execute Engine */}
        <Card variant="interactive">
          <CardHeader>
            <CardTitle>1.5s Hold Engine</CardTitle>
            <CardDescription>
              Press and hold for 1500ms to test animation frame progression.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <HoldButton onComplete={handleHoldComplete} />
            <div className="font-mono text-xs text-(--color-text-muted,#888888)">
              HANDSHAKE_STATE: {submissionStatus}
            </div>
          </CardContent>
          <CardFooter>SPRING PHYSICS & PROGRESS BAR VERIFICATION</CardFooter>
        </Card>
      </section>
    </main>
  );
}
