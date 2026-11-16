import { Button } from '@regex-to-mermaid/base-ui/components/button';
import { CheckIcon, Share2Icon } from 'lucide-react';

import { useCopyToClipboard } from '../lib/use-copy-to-clipboard.ts';

export function ShareButton() {
  const { copied, copy } = useCopyToClipboard();
  return (
    <Button variant="outline" size="sm" onClick={() => void copy(window.location.href)}>
      {copied ? <CheckIcon /> : <Share2Icon />}
      {copied ? 'Link copied' : 'Share'}
    </Button>
  );
}
