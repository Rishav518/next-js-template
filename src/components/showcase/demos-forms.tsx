'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  ShowcaseItem,
  ShowcaseSection,
} from '@/components/showcase/showcase-section';

const demoSchema = z.object({
  email: z.email('Enter a valid email address.'),
});

type DemoValues = z.infer<typeof demoSchema>;

export function DemosForms() {
  const [volume, setVolume] = useState([60]);

  const form = useForm<DemoValues>({
    resolver: zodResolver(demoSchema),
    defaultValues: { email: '' },
  });

  return (
    <ShowcaseSection
      id="forms"
      title="Form controls"
      description="Inputs, and the Form wrapper that binds them to react-hook-form and Zod."
    >
      <ShowcaseItem
        name="Input"
        file="ui/input"
        exports={['Input']}
        className="grid max-w-sm gap-3"
      >
        <Input placeholder="Text" />
        <Input type="email" placeholder="you@example.com" />
        <Input type="password" placeholder="Password" />
        <Input placeholder="Disabled" disabled />
      </ShowcaseItem>

      <ShowcaseItem
        name="Textarea"
        file="ui/textarea"
        exports={['Textarea']}
        className="grid max-w-sm gap-3"
      >
        <Textarea placeholder="Write something…" rows={3} />
      </ShowcaseItem>

      <ShowcaseItem
        name="Label"
        file="ui/label"
        exports={['Label']}
        description="Clicking the label focuses its control, because htmlFor matches the input id."
        className="grid max-w-sm gap-2"
      >
        <Label htmlFor="showcase-label-demo">Display name</Label>
        <Input id="showcase-label-demo" placeholder="Ada Lovelace" />
      </ShowcaseItem>

      <ShowcaseItem name="Checkbox" file="ui/checkbox" exports={['Checkbox']}>
        <div className="flex items-center gap-2">
          <Checkbox id="showcase-terms" defaultChecked />
          <Label htmlFor="showcase-terms">Accept terms</Label>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="showcase-disabled" disabled />
          <Label htmlFor="showcase-disabled" className="text-muted-foreground">
            Disabled
          </Label>
        </div>
      </ShowcaseItem>

      <ShowcaseItem
        name="RadioGroup"
        file="ui/radio-group"
        exports={['RadioGroup', 'RadioGroupItem']}
      >
        <RadioGroup defaultValue="monthly" className="gap-3">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="monthly" id="showcase-monthly" />
            <Label htmlFor="showcase-monthly">Monthly</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="yearly" id="showcase-yearly" />
            <Label htmlFor="showcase-yearly">Yearly</Label>
          </div>
        </RadioGroup>
      </ShowcaseItem>

      <ShowcaseItem
        name="Select"
        file="ui/select"
        exports={[
          'Select',
          'SelectContent',
          'SelectGroup',
          'SelectItem',
          'SelectLabel',
          'SelectTrigger',
          'SelectValue',
        ]}
      >
        <Select defaultValue="uk">
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Choose a region" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Europe</SelectLabel>
              <SelectItem value="uk">United Kingdom</SelectItem>
              <SelectItem value="de">Germany</SelectItem>
            </SelectGroup>
            <SelectGroup>
              <SelectLabel>Americas</SelectLabel>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="br">Brazil</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </ShowcaseItem>

      <ShowcaseItem name="Switch" file="ui/switch" exports={['Switch']}>
        <div className="flex items-center gap-2">
          <Switch id="showcase-switch" defaultChecked />
          <Label htmlFor="showcase-switch">Email notifications</Label>
        </div>
      </ShowcaseItem>

      <ShowcaseItem
        name="Slider"
        file="ui/slider"
        exports={['Slider']}
        className="grid max-w-sm gap-3"
      >
        <Slider
          value={volume}
          onValueChange={setVolume}
          max={100}
          step={1}
          aria-label="Volume"
        />
        <p className="text-muted-foreground text-sm">Value: {volume[0]}</p>
      </ShowcaseItem>

      <ShowcaseItem
        name="Form"
        file="ui/form"
        exports={[
          'Form',
          'FormControl',
          'FormDescription',
          'FormField',
          'FormItem',
          'FormLabel',
          'FormMessage',
        ]}
        description="Wires labels, descriptions and errors together with the right aria-* attributes. Submit it empty to see validation."
        className="block"
      >
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit((values) =>
              toast.success('Submitted', { description: values.email })
            )}
            className="max-w-sm space-y-4"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormDescription>Validated by Zod on submit.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Submit</Button>
          </form>
        </Form>
      </ShowcaseItem>
    </ShowcaseSection>
  );
}
