import { Button } from '@regex-to-mermaid/base-ui/components/button';
import { Loader2Icon, SparklesIcon } from 'lucide-react';
import { useState } from 'react';

/** Chrome's built-in Summarizer API (https://developer.chrome.com/docs/ai/summarizer-api). */
interface SummarizerOptions {
  sharedContext?: string;
  type?: 'tldr' | 'key-points' | 'teaser' | 'headline';
  length?: 'short' | 'medium' | 'long';
  format?: 'plain-text' | 'markdown';
}

interface Summarizer {
  summarize: (text: string) => Promise<string>;
  destroy: () => void;
}

interface SummarizerApi {
  create: (options: SummarizerOptions) => Promise<Summarizer>;
  availability: (
    options: SummarizerOptions,
  ) => Promise<'available' | 'downloadable' | 'downloading' | 'unavailable'>;
}

const SUMMARIZER_OPTIONS: SummarizerOptions = {
  type: 'tldr',
  length: 'short',
  format: 'plain-text',
};

function getSummarizer(): SummarizerApi | undefined {
  return (globalThis as { Summarizer?: SummarizerApi }).Summarizer;
}

interface AISummaryProps {
  regexPattern: string;
  flags: string;
}

export function AISummary({ regexPattern, flags }: AISummaryProps) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const isDisabled = regexPattern.trim() === '';

  const handleSummarize = async (): Promise<void> => {
    setIsLoading(true);
    setError('');
    setSummary('');
    try {
      const api = getSummarizer();
      const availability = api ? await api.availability(SUMMARIZER_OPTIONS) : 'unavailable';
      if (!api || (availability !== 'available' && availability !== 'downloadable')) {
        setError(
          'AI Summarization is not supported in your browser. This feature requires Chrome 138+ with the Summarizer API enabled.',
        );
        return;
      }
      const summarizer = await api.create({
        ...SUMMARIZER_OPTIONS,
        sharedContext:
          'You are explaining a regular expression pattern to a developer. Provide a clear, concise explanation of what the regex does, and any mistakes or improvements if applicable.',
      });
      try {
        setSummary(
          await summarizer.summarize(
            `Explain this regular expression pattern: /${regexPattern}/${flags}\n\nPlease provide a brief explanation of what this regex pattern matches and what it does.`,
          ),
        );
      } finally {
        summarizer.destroy();
      }
    } catch (caught) {
      console.error('Summarization error', caught);
      setError(
        caught instanceof Error ? caught.message : 'Failed to generate summary. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-3" aria-live="polite">
      <Button
        className="rounded-lg bg-linear-to-br from-green-600 to-blue-700 text-white hover:bg-linear-to-bl focus:ring-4 focus:ring-green-200 focus:outline-none dark:focus:ring-green-800"
        size="sm"
        onClick={() => void handleSummarize()}
        disabled={isDisabled || isLoading}
      >
        {isLoading ? <Loader2Icon className="animate-spin" /> : <SparklesIcon />}
        AI Summary
      </Button>
      {isLoading ? (
        <span className="text-sm text-muted-foreground">Generating summary...</span>
      ) : null}
      {error ? <span className="text-sm text-destructive">{error}</span> : null}
      {summary && !isLoading ? <span className="text-sm text-foreground">{summary}</span> : null}
      {!summary && !error && !isLoading ? (
        <span className="text-sm text-muted-foreground italic">
          Click to generate an AI explanation of this regex
        </span>
      ) : null}
    </div>
  );
}
