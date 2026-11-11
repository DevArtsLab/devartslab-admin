import { useState, type ComponentType } from "react";

import { EyeIcon, EyeOffIcon, GripVerticalIcon, PencilIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import CtaSection from "./preview/blocks/cta-section/cta-section";
import FaqSection from "./preview/blocks/faq-section/faq-section";
import HeroSection from "./preview/blocks/hero-section/hero-section";
import TimelineSection from "./preview/blocks/changelog-section/timeline-section";
import { faqItems } from "./data/faq-content";

type Section = {
  id: string;
  name: string;
  source: string;
  published: boolean;
};

const initialSections: Section[] = [
  { id: "hero", name: "Hero", source: "hero-section", published: true },
  { id: "cta", name: "Call to Action", source: "cta-section", published: true },
  { id: "faq", name: "FAQ", source: "faq-section", published: true },
  {
    id: "changelog",
    name: "Changelog Timeline",
    source: "changelog-section",
    published: true,
  },
];

const SECTION_COMPONENTS: Record<string, ComponentType> = {
  hero: HeroSection,
  cta: CtaSection,
  faq: () => <FaqSection faqItems={faqItems} />,
  changelog: TimelineSection,
};

const LandingManager = () => {
  const [sections, setSections] = useState(initialSections);

  const toggle = (id: string, published: boolean) =>
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, published } : s)));

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Landing Page</CardTitle>
          <CardDescription>
            Sections the public site renders, in order. Toggle a section to control what
            visitors see. Content editing and publish flow wire in later.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8" />
                <TableHead>Section</TableHead>
                <TableHead>Block</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Visible to public</TableHead>
                <TableHead className="w-16" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {sections.map((section) => (
                <TableRow key={section.id}>
                  <TableCell>
                    <GripVerticalIcon className="text-muted-foreground size-4" />
                  </TableCell>
                  <TableCell className="font-medium">{section.name}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {section.source}
                  </TableCell>
                  <TableCell>
                    <Badge variant={section.published ? "default" : "secondary"}>
                      {section.published ? "Published" : "Hidden"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Switch
                      checked={section.published}
                      onCheckedChange={(v) => toggle(section.id, v)}
                      aria-label={`Toggle ${section.name} visibility`}
                    />
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                      <PencilIcon className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <EyeIcon className="size-4" /> Live Preview
          </CardTitle>
          <CardDescription>Only published sections render below.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            {sections.filter((s) => s.published).length === 0 ? (
              <div className="text-muted-foreground flex items-center justify-center gap-2 py-16 text-sm">
                <EyeOffIcon className="size-4" /> All sections hidden — the public page
                renders nothing.
              </div>
            ) : (
              sections
                .filter((s) => s.published)
                .map((s) => {
                  const Component = SECTION_COMPONENTS[s.id];
                  return <Component key={s.id} />;
                })
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LandingManager;
