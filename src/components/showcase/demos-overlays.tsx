'use client';

import { useState } from 'react';
import { ChevronDown, Copy, Scissors, Trash2 } from 'lucide-react';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  ShowcaseItem,
  ShowcaseSection,
} from '@/components/showcase/showcase-section';

export function DemosOverlays() {
  const [deleted, setDeleted] = useState(false);

  return (
    <ShowcaseSection
      id="overlays"
      title="Overlays"
      description="Everything that renders above the page. All of these trap focus and close on Escape."
    >
      <ShowcaseItem
        name="Dialog"
        file="ui/dialog"
        exports={[
          'Dialog',
          'DialogContent',
          'DialogDescription',
          'DialogFooter',
          'DialogHeader',
          'DialogTitle',
          'DialogTrigger',
        ]}
      >
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Changes are saved when you close this dialog.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-2">
              <Label htmlFor="showcase-dialog-name">Name</Label>
              <Input id="showcase-dialog-name" defaultValue="Ada Lovelace" />
            </div>
            <DialogFooter>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </ShowcaseItem>

      <ShowcaseItem
        name="AlertDialog"
        file="ui/alert-dialog"
        exports={[
          'AlertDialog',
          'AlertDialogAction',
          'AlertDialogCancel',
          'AlertDialogContent',
          'AlertDialogDescription',
          'AlertDialogFooter',
          'AlertDialogHeader',
          'AlertDialogTitle',
          'AlertDialogTrigger',
        ]}
        description="For destructive confirmations. Unlike Dialog, it cannot be dismissed by clicking outside — the choice has to be deliberate."
      >
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">
              <Trash2 className="size-4" />
              Delete
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This cannot be undone. The record will be permanently removed.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => setDeleted(true)}>
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <span className="text-muted-foreground text-sm">
          {deleted ? 'Confirmed' : 'Nothing deleted'}
        </span>
      </ShowcaseItem>

      <ShowcaseItem
        name="Sheet"
        file="ui/sheet"
        exports={[
          'Sheet',
          'SheetContent',
          'SheetDescription',
          'SheetHeader',
          'SheetTitle',
          'SheetTrigger',
        ]}
        description="A dialog anchored to an edge. Set side to top, right, bottom or left."
      >
        {(['left', 'right', 'top', 'bottom'] as const).map((side) => (
          <Sheet key={side}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm">
                {side}
              </Button>
            </SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>Sheet from {side}</SheetTitle>
                <SheetDescription>
                  Useful for filters, or navigation on small screens.
                </SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        ))}
      </ShowcaseItem>

      <ShowcaseItem
        name="Popover"
        file="ui/popover"
        exports={['Popover', 'PopoverContent', 'PopoverTrigger']}
      >
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Open popover</Button>
          </PopoverTrigger>
          <PopoverContent className="w-72">
            <div className="grid gap-2">
              <p className="font-medium">Dimensions</p>
              <Label htmlFor="showcase-width">Width</Label>
              <Input id="showcase-width" defaultValue="100%" />
            </div>
          </PopoverContent>
        </Popover>
      </ShowcaseItem>

      <ShowcaseItem
        name="HoverCard"
        file="ui/hover-card"
        exports={['HoverCard', 'HoverCardContent', 'HoverCardTrigger']}
        description="Opens on hover, so it must never hold anything essential — touch users cannot reach it."
      >
        <HoverCard>
          <HoverCardTrigger asChild>
            <Button variant="link">@ada</Button>
          </HoverCardTrigger>
          <HoverCardContent className="w-72">
            <p className="text-sm">
              Ada Lovelace — wrote the first algorithm intended for a machine.
            </p>
          </HoverCardContent>
        </HoverCard>
      </ShowcaseItem>

      <ShowcaseItem
        name="Tooltip"
        file="ui/tooltip"
        exports={[
          'Tooltip',
          'TooltipContent',
          'TooltipProvider',
          'TooltipTrigger',
        ]}
        description="Wrap your app (or this subtree) in TooltipProvider once. Labels only — never interactive content."
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Copy">
                <Copy className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Copy to clipboard</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </ShowcaseItem>

      <ShowcaseItem
        name="DropdownMenu"
        file="ui/dropdown-menu"
        exports={[
          'DropdownMenu',
          'DropdownMenuContent',
          'DropdownMenuItem',
          'DropdownMenuLabel',
          'DropdownMenuSeparator',
          'DropdownMenuTrigger',
        ]}
        description='Items accept variant="destructive".'
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Open menu
              <ChevronDown className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2 className="size-4" />
              Delete account
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ShowcaseItem>

      <ShowcaseItem
        name="ContextMenu"
        file="ui/context-menu"
        exports={[
          'ContextMenu',
          'ContextMenuContent',
          'ContextMenuItem',
          'ContextMenuSeparator',
          'ContextMenuShortcut',
          'ContextMenuTrigger',
        ]}
        description="Right-click the area below."
        className="block"
      >
        <ContextMenu>
          <ContextMenuTrigger className="text-muted-foreground flex h-24 max-w-sm items-center justify-center rounded-lg border border-dashed text-sm">
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent className="w-48">
            <ContextMenuItem>
              <Copy className="size-4" />
              Copy
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <Scissors className="size-4" />
              Cut
              <ContextMenuShortcut>⌘X</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem>Reload</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </ShowcaseItem>

      <ShowcaseItem
        name="Menubar"
        file="ui/menubar"
        exports={[
          'Menubar',
          'MenubarContent',
          'MenubarItem',
          'MenubarMenu',
          'MenubarSeparator',
          'MenubarShortcut',
          'MenubarTrigger',
        ]}
        description="A desktop-style application menu bar."
        className="block"
      >
        <Menubar className="max-w-md">
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New tab <MenubarShortcut>⌘T</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>New window</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Print</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Undo</MenubarItem>
              <MenubarItem>Redo</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </ShowcaseItem>
    </ShowcaseSection>
  );
}
