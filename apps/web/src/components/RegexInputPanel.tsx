import { Field, FieldLabel } from '@regex-to-mermaid/base-ui/components/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
} from '@regex-to-mermaid/base-ui/components/input-group';
import { cn } from 'cn';
import { CheckIcon, CopyIcon } from 'lucide-react';

import { flagsToString } from '../lib/regex-flags.ts';
import { useCopyToClipboard } from '../lib/use-copy-to-clipboard.ts';
import { useEditorStore } from '../store/editor-store.ts';
import { MonacoEditorTextarea } from './MonacoEditorTextarea.tsx';
import { RegexFlagsSelector } from './RegexFlagsSelector.tsx';

interface RegexInputPanelProps {
  value: string;
  onChange: (value: string) => void;
}

export function RegexInputPanel({ value, onChange }: RegexInputPanelProps) {
  const setRegexInputWithParsing = useEditorStore((state) => state.setRegexInputWithParsing);
  const flags = useEditorStore((state) => state.flags);
  const { copied, copy } = useCopyToClipboard();
  const isEmpty = value.trim() === '';

  return (
    <Field className="w-full">
      <FieldLabel>Regular Expression</FieldLabel>
      <InputGroup className={cn('h-auto min-h-12 bg-background', isEmpty && 'ring-4 ring-accent')}>
        <InputGroupAddon align="inline-start">
          <InputGroupText className="font-mono text-muted-foreground">/</InputGroupText>
        </InputGroupAddon>
        <MonacoEditorTextarea
          value={value}
          onChange={onChange}
          onPaste={setRegexInputWithParsing}
          language="regexp"
          minLines={1}
          maxLines={5}
          placeholder="Enter regex pattern..."
          ariaLabel="Regular expression"
          autoFocus
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText className="font-mono text-muted-foreground">/</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <RegexFlagsSelector />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-sm"
            onClick={() => void copy(`/${value}/${flagsToString(flags)}`)}
            disabled={isEmpty}
            aria-label={copied ? 'Copied' : 'Copy regex'}
            title={copied ? 'Copied!' : 'Copy regex with flags'}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
