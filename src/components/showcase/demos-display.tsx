'use client';

import { CircleAlert, Info, Terminal } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Spinner } from '@/components/ui/spinner';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  ShowcaseItem,
  ShowcaseSection,
} from '@/components/showcase/showcase-section';

const invoices = [
  { id: 'INV-001', status: 'Paid', total: '£250.00' },
  { id: 'INV-002', status: 'Pending', total: '£150.00' },
  { id: 'INV-003', status: 'Unpaid', total: '£350.00' },
];

export function DemosDisplay() {
  return (
    <ShowcaseSection
      id="display"
      title="Display"
      description="Presentational primitives — no state, safe in server components."
    >
      <ShowcaseItem name="Badge" file="ui/badge" exports={['Badge']}>
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="outline">Outline</Badge>
      </ShowcaseItem>

      <ShowcaseItem
        name="Avatar"
        file="ui/avatar"
        exports={['Avatar', 'AvatarFallback', 'AvatarImage']}
        description="AvatarFallback shows while the image loads, and stays if it fails."
      >
        <Avatar>
          <AvatarImage src="/does-not-exist.png" alt="" />
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
        <Avatar className="size-12">
          <AvatarFallback>SU</AvatarFallback>
        </Avatar>
      </ShowcaseItem>

      <ShowcaseItem
        name="Card"
        file="ui/card"
        exports={[
          'Card',
          'CardContent',
          'CardDescription',
          'CardFooter',
          'CardHeader',
          'CardTitle',
        ]}
        className="block"
      >
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Monthly report</CardTitle>
            <CardDescription>
              Generated on the 1st of the month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">
              Card is the default container for any grouped content.
            </p>
          </CardContent>
          <CardFooter>
            <Button size="sm">Download</Button>
          </CardFooter>
        </Card>
      </ShowcaseItem>

      <ShowcaseItem
        name="Alert"
        file="ui/alert"
        exports={['Alert', 'AlertDescription', 'AlertTitle']}
        className="block space-y-3"
      >
        <Alert>
          <Terminal className="size-4" />
          <AlertTitle>Heads up</AlertTitle>
          <AlertDescription>
            You can add components to your app using the CLI.
          </AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <CircleAlert className="size-4" />
          <AlertTitle>Something went wrong</AlertTitle>
          <AlertDescription>
            Your session expired. Please sign in again.
          </AlertDescription>
        </Alert>
      </ShowcaseItem>

      <ShowcaseItem
        name="Separator"
        file="ui/separator"
        exports={['Separator']}
        className="block"
      >
        <div className="max-w-sm space-y-3 text-sm">
          <p>Above the line</p>
          <Separator />
          <p>Below the line</p>
          <div className="flex h-8 items-center gap-3">
            <span>Left</span>
            <Separator orientation="vertical" />
            <span>Right</span>
          </div>
        </div>
      </ShowcaseItem>

      <ShowcaseItem
        name="Skeleton"
        file="ui/skeleton"
        exports={['Skeleton']}
        description="Use it to hold the exact shape of the content that is loading."
        className="block"
      >
        <div className="flex items-center gap-4">
          <Skeleton className="size-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
      </ShowcaseItem>

      <ShowcaseItem name="Spinner" file="ui/spinner" exports={['Spinner']}>
        <Spinner />
        <Spinner className="size-8" />
        <span className="text-muted-foreground text-sm">
          Inline loading indicator
        </span>
      </ShowcaseItem>

      <ShowcaseItem
        name="Progress"
        file="ui/progress"
        exports={['Progress']}
        className="block"
      >
        <div className="max-w-sm space-y-3">
          <Progress value={33} />
          <Progress value={72} />
        </div>
      </ShowcaseItem>

      <ShowcaseItem
        name="AspectRatio"
        file="ui/aspect-ratio"
        exports={['AspectRatio']}
        description="Reserves the right height before content loads, so the page does not jump."
        className="block"
      >
        <div className="max-w-sm">
          <AspectRatio
            ratio={16 / 9}
            className="bg-muted flex items-center justify-center rounded-lg"
          >
            <span className="text-muted-foreground flex items-center gap-2 text-sm">
              <Info className="size-4" /> 16 / 9
            </span>
          </AspectRatio>
        </div>
      </ShowcaseItem>

      <ShowcaseItem
        name="Table"
        file="ui/table"
        exports={[
          'Table',
          'TableBody',
          'TableCaption',
          'TableCell',
          'TableHead',
          'TableHeader',
          'TableRow',
        ]}
        description="Wrap it in an overflow-x-auto container so it scrolls on narrow screens instead of stretching the page."
        className="block"
      >
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableCaption>Recent invoices</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.id}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        invoice.status === 'Paid' ? 'default' : 'secondary'
                      }
                    >
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{invoice.total}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </ShowcaseItem>
    </ShowcaseSection>
  );
}
