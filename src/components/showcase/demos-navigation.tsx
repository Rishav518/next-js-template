'use client';

import { useState } from 'react';
import { ChevronsUpDown } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ShowcaseItem,
  ShowcaseSection,
} from '@/components/showcase/showcase-section';

export function DemosNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <ShowcaseSection
      id="navigation"
      title="Navigation & disclosure"
      description="Moving between views, and showing or hiding content in place."
    >
      <ShowcaseItem
        name="Tabs"
        file="ui/tabs"
        exports={['Tabs', 'TabsContent', 'TabsList', 'TabsTrigger']}
        className="block"
      >
        <Tabs defaultValue="account" className="max-w-md">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
          <TabsContent
            value="account"
            className="text-muted-foreground pt-4 text-sm"
          >
            Change your display name and email here.
          </TabsContent>
          <TabsContent
            value="password"
            className="text-muted-foreground pt-4 text-sm"
          >
            Change your password here.
          </TabsContent>
        </Tabs>
      </ShowcaseItem>

      <ShowcaseItem
        name="Accordion"
        file="ui/accordion"
        exports={[
          'Accordion',
          'AccordionContent',
          'AccordionItem',
          'AccordionTrigger',
        ]}
        description='type="single" with collapsible, or type="multiple" to open several.'
        className="block"
      >
        <Accordion type="single" collapsible className="max-w-md">
          <AccordionItem value="one">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Yes. It follows the WAI-ARIA accordion pattern and is fully
              keyboard navigable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="two">
            <AccordionTrigger>Is it styled?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Yes, and the file is yours to restyle.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ShowcaseItem>

      <ShowcaseItem
        name="Collapsible"
        file="ui/collapsible"
        exports={['Collapsible', 'CollapsibleContent', 'CollapsibleTrigger']}
        className="block"
      >
        <Collapsible open={open} onOpenChange={setOpen} className="max-w-md">
          <div className="flex items-center justify-between gap-4 rounded-lg border px-4 py-2">
            <span className="text-sm font-medium">Advanced settings</span>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Toggle">
                <ChevronsUpDown className="size-4" />
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent className="text-muted-foreground px-4 py-3 text-sm">
            These options are hidden until you need them.
          </CollapsibleContent>
        </Collapsible>
      </ShowcaseItem>

      <ShowcaseItem
        name="Breadcrumb"
        file="ui/breadcrumb"
        exports={[
          'Breadcrumb',
          'BreadcrumbItem',
          'BreadcrumbLink',
          'BreadcrumbList',
          'BreadcrumbPage',
          'BreadcrumbSeparator',
        ]}
        description="BreadcrumbPage marks the current page with aria-current, so it is not a link."
        className="block"
      >
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/components">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </ShowcaseItem>

      <ShowcaseItem
        name="Pagination"
        file="ui/pagination"
        exports={[
          'Pagination',
          'PaginationContent',
          'PaginationEllipsis',
          'PaginationItem',
          'PaginationLink',
          'PaginationNext',
          'PaginationPrevious',
        ]}
        className="block"
      >
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                2
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </ShowcaseItem>

      <ShowcaseItem
        name="NavigationMenu"
        file="ui/navigation-menu"
        exports={[
          'NavigationMenu',
          'NavigationMenuContent',
          'NavigationMenuItem',
          'NavigationMenuLink',
          'NavigationMenuList',
          'NavigationMenuTrigger',
        ]}
        description="For site-level navigation with dropdown panels."
        className="block"
      >
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Product</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-64 gap-1 p-3">
                  <li>
                    <NavigationMenuLink
                      href="#"
                      className="hover:bg-accent block rounded-md p-2 text-sm"
                    >
                      Overview
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink
                      href="#"
                      className="hover:bg-accent block rounded-md p-2 text-sm"
                    >
                      Integrations
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </ShowcaseItem>

      <ShowcaseItem
        name="ScrollArea"
        file="ui/scroll-area"
        exports={['ScrollArea']}
        description="A styled scroll container with a consistent scrollbar across browsers."
        className="block"
      >
        <ScrollArea className="h-40 w-full max-w-sm rounded-lg border p-4">
          {Array.from({ length: 20 }, (_, index) => (
            <div key={index}>
              <p className="py-1 text-sm">Row {index + 1}</p>
              {index < 19 ? <Separator /> : null}
            </div>
          ))}
        </ScrollArea>
      </ShowcaseItem>
    </ShowcaseSection>
  );
}
