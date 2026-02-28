'use client';

import { useState, useEffect } from 'react';
import { generateSkillApplication } from '@/ai/flows/generate-skill-application';
import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

export function SkillInsightDialog({ skillName }: { skillName: string }) {
  const [scenario, setScenario] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchScenario() {
      if (!skillName) return;

      setIsLoading(true);
      setError(null);
      try {
        const result = await generateSkillApplication({ skill: skillName });
        setScenario(result.scenario);
      } catch (e) {
        console.error('Failed to generate skill insight:', e);
        setError('Could not generate an insight for this skill at the moment. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    }
    fetchScenario();
  }, [skillName]);

  return (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          Practical Application: <span className="text-primary">{skillName}</span>
        </DialogTitle>
        <DialogDescription>
          An AI-generated scenario showcasing how this skill was applied.
        </DialogDescription>
      </DialogHeader>
      <div className="py-4">
        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        )}
        {error && (
           <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {!isLoading && !error && scenario && (
          <p className="leading-relaxed text-sm text-foreground">{scenario}</p>
        )}
      </div>
    </>
  );
}
