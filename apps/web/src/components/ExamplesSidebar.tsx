import { Button } from '@regex-to-mermaid/base-ui/components/button';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@regex-to-mermaid/base-ui/components/sidebar';
import { Link } from '@tanstack/react-router';
import { BookOpenIcon, XIcon } from 'lucide-react';

import { type CategoryKey, REGEX_EXAMPLES } from '../lib/example-patterns.ts';

interface ExamplesSidebarProps {
  onExampleSelected: (pattern: string) => void;
}

export function ExamplesSidebar({ onExampleSelected }: ExamplesSidebarProps) {
  const { setOpen, setOpenMobile } = useSidebar();
  const close = (): void => {
    setOpen(false);
    setOpenMobile(false);
  };

  return (
    <Sidebar variant="sidebar" collapsible="offcanvas">
      <SidebarHeader className="border-b border-border px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpenIcon className="size-5 text-primary" aria-hidden="true" />
            <span className="font-semibold text-foreground">Regex Examples</span>
          </div>
          <Button variant="ghost" size="icon-xs" onClick={close} aria-label="Close sidebar">
            <XIcon />
          </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {(Object.keys(REGEX_EXAMPLES) as CategoryKey[]).map((categoryKey) => {
          const category = REGEX_EXAMPLES[categoryKey];
          return (
            <SidebarGroup key={categoryKey}>
              <SidebarGroupLabel>{category.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {Object.entries(category.patterns).map(([slug, example]) => (
                    <SidebarMenuItem key={slug}>
                      <SidebarMenuButton
                        className="h-auto cursor-pointer flex-col items-start gap-0.5 py-2"
                        // Hovering previews the example in the editor.
                        onMouseEnter={() =>
                          requestAnimationFrame(() => onExampleSelected(example.pattern))
                        }
                        render={
                          <Link
                            to="/examples/$slug/"
                            params={{ slug }}
                            className="no-link-styles"
                            onClick={(event) => {
                              event.preventDefault();
                              onExampleSelected(example.pattern);
                              close();
                            }}
                          />
                        }
                      >
                        <span className="text-sm font-medium">{example.description}</span>
                        <span className="w-full truncate font-mono text-xs text-muted-foreground">
                          {example.pattern}
                        </span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>
    </Sidebar>
  );
}
