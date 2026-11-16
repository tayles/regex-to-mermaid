import { Button } from '@regex-to-mermaid/base-ui/components/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@regex-to-mermaid/base-ui/components/dropdown-menu';
import { InputGroupButton } from '@regex-to-mermaid/base-ui/components/input-group';

import { DEFAULT_FLAGS, FLAG_LABELS, flagsToString, REGEX_FLAGS } from '../lib/regex-flags.ts';
import { useEditorStore } from '../store/editor-store.ts';

export function RegexFlagsSelector() {
  const flags = useEditorStore((state) => state.flags);
  const toggleFlag = useEditorStore((state) => state.toggleFlag);
  const setFlags = useEditorStore((state) => state.setFlags);
  const active = flagsToString(flags);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <InputGroupButton
            size="sm"
            className="min-w-[60px]"
            aria-label="Regular expression flags"
          />
        }
      >
        {active || 'flags'}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuGroup>
          <div className="flex items-center justify-between px-1.5 py-1">
            <DropdownMenuLabel className="p-0 select-none">
              Regular Expression Flags
            </DropdownMenuLabel>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setFlags({ ...DEFAULT_FLAGS })}
              disabled={!active}
            >
              Clear all
            </Button>
          </div>
          <DropdownMenuSeparator />
          {REGEX_FLAGS.map((flag) => (
            <DropdownMenuCheckboxItem
              key={flag}
              checked={flags[flag]}
              closeOnClick={false}
              onCheckedChange={() => toggleFlag(flag)}
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-medium">{FLAG_LABELS[flag].label}</span>
                <span className="text-xs text-muted-foreground">
                  {FLAG_LABELS[flag].description}
                </span>
              </div>
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
