// tweakcn-style theme customizer: presets + live token controls writing
// shadcn CSS vars on :root. Persists to localStorage under 'dal-admin-theme'.
// Preset values follow the tweakcn model (oklch tokens per mode).
import { useEffect, useState } from "react";
import { useTheme } from "@/lib/theme";

import { CheckIcon, CopyIcon, DownloadIcon, RotateCcwIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type TokenSet = Record<string, string>;
type Preset = { id: string; name: string; light: TokenSet; dark: TokenSet };

const PRESETS: Preset[] = [
  {
    id: "default",
    name: "Default Neutral",
    light: {},
    dark: {},
  },
  {
    id: "ocean",
    name: "Ocean",
    light: {
      "--primary": "oklch(0.55 0.18 250)",
      "--primary-foreground": "oklch(0.98 0 0)",
      "--accent": "oklch(0.92 0.05 240)",
      "--accent-foreground": "oklch(0.3 0.1 250)",
      "--ring": "oklch(0.55 0.18 250)",
    },
    dark: {
      "--primary": "oklch(0.7 0.15 240)",
      "--primary-foreground": "oklch(0.15 0.05 250)",
      "--accent": "oklch(0.3 0.08 240)",
      "--accent-foreground": "oklch(0.9 0.05 240)",
      "--ring": "oklch(0.7 0.15 240)",
    },
  },
  {
    id: "forest",
    name: "Forest",
    light: {
      "--primary": "oklch(0.5 0.13 155)",
      "--primary-foreground": "oklch(0.98 0 0)",
      "--accent": "oklch(0.93 0.06 150)",
      "--accent-foreground": "oklch(0.3 0.08 150)",
      "--ring": "oklch(0.5 0.13 155)",
    },
    dark: {
      "--primary": "oklch(0.72 0.14 155)",
      "--primary-foreground": "oklch(0.15 0.05 150)",
      "--accent": "oklch(0.3 0.07 150)",
      "--accent-foreground": "oklch(0.9 0.05 150)",
      "--ring": "oklch(0.72 0.14 155)",
    },
  },
  {
    id: "ember",
    name: "Ember",
    light: {
      "--primary": "oklch(0.55 0.2 45)",
      "--primary-foreground": "oklch(0.98 0 0)",
      "--accent": "oklch(0.93 0.07 50)",
      "--accent-foreground": "oklch(0.35 0.12 40)",
      "--ring": "oklch(0.55 0.2 45)",
    },
    dark: {
      "--primary": "oklch(0.7 0.18 50)",
      "--primary-foreground": "oklch(0.15 0.05 40)",
      "--accent": "oklch(0.3 0.08 45)",
      "--accent-foreground": "oklch(0.9 0.06 50)",
      "--ring": "oklch(0.7 0.18 50)",
    },
  },
  {
    id: "violet",
    name: "Violet",
    light: {
      "--primary": "oklch(0.5 0.2 300)",
      "--primary-foreground": "oklch(0.98 0 0)",
      "--accent": "oklch(0.93 0.06 300)",
      "--accent-foreground": "oklch(0.3 0.1 300)",
      "--ring": "oklch(0.5 0.2 300)",
    },
    dark: {
      "--primary": "oklch(0.72 0.17 300)",
      "--primary-foreground": "oklch(0.15 0.06 300)",
      "--accent": "oklch(0.3 0.08 300)",
      "--accent-foreground": "oklch(0.9 0.06 300)",
      "--ring": "oklch(0.72 0.17 300)",
    },
  },
];

const SWATCH_TOKENS = ["--primary", "--secondary", "--accent", "--muted"] as const;
const TOKEN_KEYS = [
  "--primary",
  "--primary-foreground",
  "--secondary",
  "--secondary-foreground",
  "--accent",
  "--accent-foreground",
  "--ring",
] as const;
const RADIUS_OPTIONS = ["0rem", "0.375rem", "0.625rem", "0.875rem", "1.25rem"];

const STORAGE_KEY = "dal-admin-theme";

type Saved = { presetId: string; radius: string; overrides: TokenSet };

const loadSaved = (): Saved | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
};

function applyTokens(tokens: TokenSet) {
  Object.entries(tokens).forEach(([k, v]) =>
    document.documentElement.style.setProperty(k, v),
  );
}

function clearTokens() {
  const saved = loadSaved();
  const keys = new Set<string>([
    ...TOKEN_KEYS,
    "--radius",
    ...(saved ? Object.keys(saved.overrides) : []),
    ...PRESETS.flatMap((p) => [...Object.keys(p.light), ...Object.keys(p.dark)]),
  ]);
  keys.forEach((k) => document.documentElement.style.removeProperty(k));
}

const ThemeManager = () => {
  const { resolvedTheme } = useTheme();
  const [presetId, setPresetId] = useState("default");
  const [radius, setRadius] = useState("0.625rem");
  const [overrides, setOverrides] = useState<TokenSet>({});
  const [copied, setCopied] = useState(false);

  // Restore saved theme on mount.
  useEffect(() => {
    const saved = loadSaved();
    if (saved) {
      setPresetId(saved.presetId);
      setRadius(saved.radius);
      setOverrides(saved.overrides);
    }
  }, []);

  // Apply whenever preset/radius/overrides/mode changes.
  useEffect(() => {
    clearTokens();
    const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
    applyTokens(resolvedTheme === "dark" ? preset.dark : preset.light);
    document.documentElement.style.setProperty("--radius", radius);
    applyTokens(overrides);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ presetId, radius, overrides }));
  }, [presetId, radius, overrides, resolvedTheme]);

  const setToken = (token: string, value: string) =>
    setOverrides((prev) => ({ ...prev, [token]: value }));

  const reset = () => {
    setPresetId("default");
    setRadius("0.625rem");
    setOverrides({});
    clearTokens();
    localStorage.removeItem(STORAGE_KEY);
  };

  const copyCss = async () => {
    const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
    const tokens = { ...preset.light, "--radius": radius, ...overrides };
    const css = `:root {\n${Object.entries(tokens)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join("\n")}\n}`;
    await navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // Emit a shadcn registry item matching public/r/nova-theme.json so the theme
  // can be published to the @devartslab registry and installed fleet-wide via
  // `shadcn add @devartslab/nova-theme`. Overrides land in the active mode block.
  const downloadRegistryItem = () => {
    const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
    const item = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: "nova-theme",
      type: "registry:style",
      title: "DevArts Lab theme",
      description:
        'Lab theme tokens exported from the admin theme command center. Requires: @import "@fontsource-variable/geist"; @import "tw-animate-css"; @custom-variant dark (&:is(.dark *));',
      dependencies: ["@fontsource-variable/geist", "tw-animate-css"],
      cssVars: {
        theme: {
          "--font-sans":
            '"Geist Variable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
          "--font-heading": "var(--font-sans)",
        },
        light: {
          "--radius": radius,
          ...preset.light,
          ...(resolvedTheme === "light" ? overrides : {}),
        },
        dark: { ...preset.dark, ...(resolvedTheme === "dark" ? overrides : {}) },
      },
    };
    const blob = new Blob([JSON.stringify(item, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nova-theme.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle>Theme</CardTitle>
            <CardDescription>
              Platform theme. Changes apply live and persist locally; token overrides
              apply to the active mode. Export a registry item, drop it into public/r/,
              and the fleet installs it with shadcn add @devartslab/nova-theme. Uses the
              tweakcn token model (shadcn CSS vars, oklch).
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={copyCss}>
              {copied ? <CheckIcon /> : <CopyIcon />} Copy CSS
            </Button>
            <Button variant="outline" onClick={downloadRegistryItem}>
              <DownloadIcon /> Registry item
            </Button>
            <Button variant="outline" onClick={reset}>
              <RotateCcwIcon /> Reset
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div>
            <Label className="mb-2 block">Presets</Label>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setPresetId(preset.id)}
                  className={`rounded-lg border p-3 text-left transition hover:border-foreground/40 ${presetId === preset.id ? "ring-ring ring-2" : ""}`}
                >
                  <div className="mb-2 flex gap-1">
                    {SWATCH_TOKENS.map((t) => (
                      <span
                        key={t}
                        className="size-5 rounded-full border"
                        style={{ backgroundColor: preset.light[t] ?? `var(${t})` }}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium">{preset.name}</span>
                  {presetId === preset.id && <Badge className="ml-2">Active</Badge>}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <Label className="mb-2 block">Radius</Label>
              <Select value={radius} onValueChange={(v) => v && setRadius(v)}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {RADIUS_OPTIONS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block">
                Token overrides (oklch or any CSS color)
              </Label>
              <div className="grid gap-2">
                {TOKEN_KEYS.map((token) => (
                  <div key={token} className="flex items-center gap-3">
                    <code className="text-muted-foreground w-48 text-xs">{token}</code>
                    <Input
                      className="h-8 font-mono text-xs"
                      placeholder="inherit from preset"
                      value={overrides[token] ?? ""}
                      onChange={(e) => setToken(token, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preview</CardTitle>
          <CardDescription>Common elements under the active theme.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Badge>Badge</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Input placeholder="Input field" className="w-56" />
        </CardContent>
      </Card>
    </div>
  );
};

export default ThemeManager;
