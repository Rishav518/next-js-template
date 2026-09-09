'use client';

import { useState } from 'react';
import { AlignCenter, AlignLeft, AlignRight, Bold, Mail } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import {
  ShowcaseItem,
  ShowcaseSection,
} from '@/components/showcase/showcase-section';

export function DemosActions() {
  const [bold, setBold] = useState(false);
  const [align, setAlign] = useState('left');

  return (
    <ShowcaseSection
      id="actions"
      title="Actions"
      description="Buttons and pressable toggles."
    >
      <ShowcaseItem
        name="Button"
        file="ui/button"
        exports={['Button']}
        description="Six variants and four sizes. `asChild` renders a Link or anchor instead of a <button> while keeping the styling."
      >
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label="Email">
          <Mail className="size-4" />
        </Button>
        <Button disabled>Disabled</Button>
      </ShowcaseItem>

      <ShowcaseItem
        name="Toggle"
        file="ui/toggle"
        exports={['Toggle']}
        description="A single on/off button. Controlled here, but works uncontrolled too."
      >
        <Toggle
          pressed={bold}
          onPressedChange={setBold}
          aria-label="Toggle bold"
        >
          <Bold className="size-4" />
        </Toggle>
        <span className="text-muted-foreground text-sm">
          {bold ? 'pressed' : 'not pressed'}
        </span>
      </ShowcaseItem>

      <ShowcaseItem
        name="ToggleGroup"
        file="ui/toggle-group"
        exports={['ToggleGroup', 'ToggleGroupItem']}
        description='Mutually exclusive toggles. Pass type="multiple" to allow several at once.'
      >
        <ToggleGroup
          type="single"
          value={align}
          onValueChange={(value) => value && setAlign(value)}
        >
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeft className="size-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align centre">
            <AlignCenter className="size-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRight className="size-4" />
          </ToggleGroupItem>
        </ToggleGroup>
        <span className="text-muted-foreground text-sm">{align}</span>
      </ShowcaseItem>
    </ShowcaseSection>
  );
}
