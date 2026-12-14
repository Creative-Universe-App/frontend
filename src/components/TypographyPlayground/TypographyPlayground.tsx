"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Link } from "@react-spectrum/s2/Link";
import { TextField } from "@react-spectrum/s2/TextField";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { Switch } from "@react-spectrum/s2/Switch";
import { Tabs, TabList, Tab, TabPanel, type Key } from "@react-spectrum/s2/Tabs";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Container } from "@/components/Layout";
import styles from "./TypographyPlayground.module.css";

const groups = [
  {
    name: "Heading",
    description: "Content page headings",
    sample: "Creative workspace",
    specimens: [
      { token: "heading-2xs", className: style({ font: "heading-2xs" }) },
      { token: "heading-xs", className: style({ font: "heading-xs" }) },
      { token: "heading-sm", className: style({ font: "heading-sm" }) },
      { token: "heading", className: style({ font: "heading" }) },
      { token: "heading-lg", className: style({ font: "heading-lg" }) },
      { token: "heading-xl", className: style({ font: "heading-xl" }) },
      { token: "heading-2xl", className: style({ font: "heading-2xl" }) },
      { token: "heading-3xl", className: style({ font: "heading-3xl" }) },
    ],
  },
  {
    name: "Title",
    description: "Titles in cards and panels",
    sample: "Project overview",
    specimens: [
      { token: "title-xs", className: style({ font: "title-xs" }) },
      { token: "title-sm", className: style({ font: "title-sm" }) },
      { token: "title", className: style({ font: "title" }) },
      { token: "title-lg", className: style({ font: "title-lg" }) },
      { token: "title-xl", className: style({ font: "title-xl" }) },
      { token: "title-2xl", className: style({ font: "title-2xl" }) },
      { token: "title-3xl", className: style({ font: "title-3xl" }) },
    ],
  },
  {
    name: "Body",
    description: "Reading and descriptive content",
    sample: "Keep your creative projects moving forward.",
    specimens: [
      { token: "body-2xs", className: style({ font: "body-2xs" }) },
      { token: "body-xs", className: style({ font: "body-xs" }) },
      { token: "body-sm", className: style({ font: "body-sm" }) },
      { token: "body", className: style({ font: "body" }) },
      { token: "body-lg", className: style({ font: "body-lg" }) },
      { token: "body-xl", className: style({ font: "body-xl" }) },
      { token: "body-2xl", className: style({ font: "body-2xl" }) },
      { token: "body-3xl", className: style({ font: "body-3xl" }) },
    ],
  },
  {
    name: "UI",
    description: "Interactive labels and interface text",
    sample: "Create new project",
    specimens: [
      { token: "ui-xs", className: style({ font: "ui-xs" }) },
      { token: "ui-sm", className: style({ font: "ui-sm" }) },
      { token: "ui", className: style({ font: "ui" }) },
      { token: "ui-lg", className: style({ font: "ui-lg" }) },
      { token: "ui-xl", className: style({ font: "ui-xl" }) },
      { token: "ui-2xl", className: style({ font: "ui-2xl" }) },
      { token: "ui-3xl", className: style({ font: "ui-3xl" }) },
    ],
  },
  {
    name: "Detail",
    description: "Secondary information and metadata",
    sample: "Updated 5 minutes ago",
    specimens: [
      { token: "detail-sm", className: style({ font: "detail-sm" }) },
      { token: "detail", className: style({ font: "detail" }) },
      { token: "detail-lg", className: style({ font: "detail-lg" }) },
      { token: "detail-xl", className: style({ font: "detail-xl" }) },
    ],
  },
  {
    name: "Code",
    description: "Technical text",
    sample: "project.status = active",
    specimens: [
      { token: "code-sm", className: style({ font: "code-sm" }) },
      { token: "code-xs", className: style({ font: "code-xs" }) },
      { token: "code", className: style({ font: "code" }) },
      { token: "code-lg", className: style({ font: "code-lg" }) },
      { token: "code-xl", className: style({ font: "code-xl" }) },
    ],
  },
];

// Reference values from Adobe Spectrum design data, not runtime CSS overrides.
const foundationSizes = [
  { token: "font-size-25", desktop: 10, mobile: 12 },
  { token: "font-size-50", desktop: 11, mobile: 13 },
  { token: "font-size-75", desktop: 12, mobile: 15 },
  { token: "font-size-100", desktop: 14, mobile: 17 },
  { token: "font-size-200", desktop: 16, mobile: 19 },
  { token: "font-size-300", desktop: 18, mobile: 22 },
  { token: "font-size-400", desktop: 20, mobile: 24 },
  { token: "font-size-500", desktop: 22, mobile: 27 },
  { token: "font-size-600", desktop: 25, mobile: 31 },
  { token: "font-size-700", desktop: 28, mobile: 34 },
  { token: "font-size-800", desktop: 32, mobile: 39 },
  { token: "font-size-900", desktop: 36, mobile: 44 },
  { token: "font-size-1000", desktop: 40, mobile: 49 },
  { token: "font-size-1100", desktop: 45, mobile: 55 },
  { token: "font-size-1200", desktop: 51, mobile: 62 },
  { token: "font-size-1300", desktop: 58, mobile: 70 },
  { token: "font-size-1400", desktop: 65, mobile: 79 },
  { token: "font-size-1500", desktop: 73, mobile: 88 },
];

const specimenCount = groups.reduce((total, group) => total + group.specimens.length, 0);
const recommendedRoles = [
  { role: "Page heading", token: "heading-xl", sample: "Notifications" },
  { role: "Section heading", token: "heading-sm", sample: "Recent activity" },
  { role: "Card or panel title", token: "title", sample: "Creative requests" },
  { role: "Reading text", token: "body", sample: "Review the latest updates from your team." },
  { role: "Compact list text", token: "body-sm", sample: "Creative Team assigned you a task." },
  { role: "Interface label", token: "ui", sample: "View all notifications" },
  { role: "Timestamp or metadata", token: "detail", sample: "5 minutes ago" },
  { role: "Code", token: "code", sample: "status = unread" },
];
const presetsByToken = new Map(groups.flatMap(group => group.specimens.map(preset => [preset.token, preset.className] as const)));

const metadataStyle = style({ font: "ui-sm", color: "neutral-subdued" });
const dividerStyle = style({ borderBottomWidth: 1, borderStyle: "solid", borderColor: "gray-300" });
const panelStyle = style({ backgroundColor: "layer-1", borderRadius: "lg" });

const articleVariants = [
  {
    id: "native",
    name: "Native Spectrum",
    description: "Original Spectrum tokens and device-dependent scaling.",
    heading: style({ font: "heading-lg" }),
    body: style({ font: "body" }),
    metadata: style({ font: "detail" }),
  },
  {
    id: "compact",
    name: "Compact Spectrum",
    description: "Smaller native Spectrum tokens with built-in device-dependent scaling.",
    heading: style({ font: "heading-sm" }),
    body: style({ font: "body-sm" }),
    metadata: style({ font: "detail-sm" }),
  },
];

interface FontMetrics {
  size: string;
  lineHeight: string;
  weight: string;
}

export default function TypographyPlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<Record<string, FontMetrics>>({});
  const [viewport, setViewport] = useState<number | null>(null);
  const [pointerType, setPointerType] = useState<"coarse" | "other" | null>(null);
  const [customText, setCustomText] = useState("");
  const [tab, setTab] = useState<Key>("rules");
  const [category, setCategory] = useState("all");
  const [previewMobileBase, setPreviewMobileBase] = useState(false);
  const [scale, setScale] = useState({ fontBase: "", component: "" });
  const visibleGroups = category === "all" ? groups : groups.filter(group => group.name === category);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next: Record<string, FontMetrics> = {};
        container.querySelectorAll<HTMLElement>("[data-font-token]").forEach(element => {
          const token = element.dataset.fontToken;
          if (!token) return;
          const computed = window.getComputedStyle(element);
          next[token] = {
            size: computed.fontSize,
            lineHeight: computed.lineHeight,
            weight: computed.fontWeight,
          };
        });
        setMetrics(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
        setViewport(window.innerWidth);
        const computed = window.getComputedStyle(container);
        const fontBase = computed.getPropertyValue("--s2-font-size-base").trim();
        const component = computed.getPropertyValue("--s2-scale").trim();
        setScale(previous => previous.fontBase === fontBase && previous.component === component ? previous : { fontBase, component });
        setPointerType(window.matchMedia("(pointer: coarse)").matches ? "coarse" : "other");
      });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    window.addEventListener("resize", measure);
    const pointer = window.matchMedia("(pointer: coarse)");
    pointer.addEventListener("change", measure);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      pointer.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
    };
  }, [tab, category, previewMobileBase]);

  return (
    <Container variant="wide" className="flex-1 py-6 md:py-8">
      <header className="flex flex-col gap-3">
        <Link href="/playground">Back to Playground</Link>
        <div className="flex flex-col gap-1">
          <h1 className={style({ font: "title-xl" })}>Typography Playground</h1>
          <p className={metadataStyle}>Native Spectrum 2 · {specimenCount} font presets · {foundationSizes.length} foundation sizes</p>
        </div>
        <div className={`flex flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 ${panelStyle} ${metadataStyle}`}>
          <span>Viewport: <strong className="tabular-nums">{viewport === null ? "Measuring..." : `${viewport}px`}</strong></span>
          <span>Primary pointer: <strong>{pointerType === null ? "Measuring..." : pointerType === "coarse" ? "Coarse" : "Other"}</strong></span>
        </div>
      </header>

      <div className="mt-4">
        <Switch isSelected={previewMobileBase} onChange={setPreviewMobileBase}>Preview Spectrum mobile font base</Switch>
        <p className={metadataStyle}>Applies base 17 only to the samples below at widths under 768 px. Turn it off to see the app’s current mobile trial at base 14.</p>
      </div>
      <div ref={containerRef} className={`mt-4 min-w-0 ${previewMobileBase ? styles.mobileBasePreview : ""}`}>
        <p className={metadataStyle}>Active sample font base: {scale.fontBase || "…"} · Component scale: {scale.component || "…"}</p>
        <Tabs aria-label="Typography playground views" selectedKey={tab} onSelectionChange={setTab} styles={style({ width: "full" })}>
          <TabList>
            <Tab id="rules">Usage rules</Tab>
            <Tab id="presets">Presets</Tab>
            <Tab id="article">Article</Tab>
            <Tab id="reference">Sizes</Tab>
          </TabList>

          <TabPanel id="rules">
            <section className="flex min-w-0 flex-col gap-4 pt-4" aria-labelledby="typography-rules">
              <h2 id="typography-rules" className={style({ font: "heading-sm" })}>Choose a preset by text role</h2>
              <p className={style({ font: "body" })}>Start with the same semantic preset across viewports. Let Spectrum resolve the font metrics. If a layout needs a different density, choose the next Spectrum preset and check wrapping at narrow widths.</p>
              <dl className={`m-0 px-4 ${panelStyle}`}>
                {recommendedRoles.map(({role, token, sample}) => (
                  <div key={role} className={`grid min-w-0 gap-2 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] ${dividerStyle}`}>
                    <dt className={metadataStyle}>{role} · <code>{token}</code></dt>
                    <dd className="m-0 min-w-0">
                      <p data-font-token={token} className={`wrap-anywhere ${presetsByToken.get(token)}`}>{sample}</p>
                      <p className={metadataStyle}>{metrics[token]?.size ?? "…"} / {metrics[token]?.lineHeight ?? "…"} · weight {metrics[token]?.weight ?? "…"}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </TabPanel>

          <TabPanel id="presets">
            <div className="flex min-w-0 flex-col gap-6 pt-4">
              <section className={`flex flex-col gap-3 p-4 ${panelStyle}`} aria-label="Specimen controls">
                <div className="grid min-w-0 grid-cols-1 items-end gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto]">
                  <Picker label="Category" value={category} onChange={value => setCategory(String(value))} styles={style({ width: "full" })}>
                    <PickerItem id="all">All presets ({specimenCount})</PickerItem>
                    {groups.map(group => (
                      <PickerItem key={group.name} id={group.name} textValue={group.name}>
                        {group.name} ({group.specimens.length})
                      </PickerItem>
                    ))}
                  </Picker>
                  <TextField label="Sample text (optional)" value={customText} onChange={setCustomText}
                    placeholder="Type to compare the same text" styles={style({ width: "full" })} />
                  <Button variant="secondary" onPress={() => setCustomText("")} isDisabled={!customText}>Reset sample</Button>
                </div>
                <p className={metadataStyle}>Sizes below are measured from this browser, not fixed pixel overrides.</p>
              </section>

              {visibleGroups.map(group => (
                <section key={group.name} aria-labelledby={`scale-${group.name}`} className="flex min-w-0 flex-col gap-3">
                  <header className="flex flex-col gap-1">
                    <h2 id={`scale-${group.name}`} className={style({ font: "title-lg" })}>{group.name} ({group.specimens.length})</h2>
                    <p className={metadataStyle}>{group.description}</p>
                  </header>
                  <div className={`overflow-hidden px-4 ${panelStyle}`}>
                    <div className={`hidden items-center gap-4 py-3 lg:grid lg:grid-cols-[140px_minmax(0,1fr)_240px] ${dividerStyle} ${metadataStyle}`} aria-hidden="true">
                      <span>Token</span>
                      <span>Preview</span>
                      <div className="grid grid-cols-3 gap-2 text-right">
                        <span>Size</span><span>Line height</span><span>Weight</span>
                      </div>
                    </div>
                    {group.specimens.map((specimen, index) => {
                      const measured = metrics[specimen.token];
                      return (
                        <div key={specimen.token} className={`grid min-w-0 grid-cols-1 items-center gap-2 py-3 lg:grid-cols-[140px_minmax(0,1fr)_240px] lg:gap-4 lg:py-4 ${index < group.specimens.length - 1 ? dividerStyle : ""}`}>
                          <code className={`min-w-0 wrap-anywhere ${style({ font: "ui-sm", fontWeight: "medium" })}`}>{specimen.token}</code>
                          <p data-font-token={specimen.token} className={`min-w-0 wrap-anywhere ${specimen.className}`}>
                            {customText || group.sample}
                          </p>
                          <dl className={`m-0 grid grid-cols-3 gap-2 tabular-nums lg:text-right ${metadataStyle}`}>
                            <div className="min-w-0">
                              <dt className="lg:sr-only">Size</dt>
                              <dd className={`m-0 ${style({ fontWeight: "medium", color: "neutral" })}`}>{measured?.size ?? "…"}</dd>
                            </div>
                            <div className="min-w-0"><dt className="lg:sr-only">Line height</dt><dd className="m-0">{measured?.lineHeight ?? "…"}</dd></div>
                            <div className="min-w-0"><dt className="lg:sr-only">Weight</dt><dd className="m-0">{measured?.weight ?? "…"}</dd></div>
                          </dl>
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </TabPanel>

          <TabPanel id="article">
            <section className="flex min-w-0 flex-col gap-4 pt-4" aria-labelledby="article-preview">
              <header className="flex flex-col gap-1">
                <h2 id="article-preview" className={style({ font: "title-lg" })}>Article comparison</h2>
                <p className={metadataStyle}>Identical content and layout, using standard and compact native Spectrum tokens.</p>
              </header>
              <div className="grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-2 lg:gap-6">
                {articleVariants.map(variant => (
                  <section key={variant.id} className="flex min-w-0 flex-col gap-3" aria-labelledby={`article-${variant.id}`}>
                    <header className="flex flex-col gap-1">
                      <h3 id={`article-${variant.id}`} className={style({ font: "title" })}>{variant.name}</h3>
                      <p className={metadataStyle}>{variant.description}</p>
                    </header>
                    <article className={`flex min-w-0 flex-col gap-4 p-4 md:p-6 ${panelStyle}`}>
                      <header className="flex flex-col gap-2">
                        <p data-font-token={`article-${variant.id}-metadata`} className={variant.metadata}>Creative Universe · December 9, 2026</p>
                        <h4 data-font-token={`article-${variant.id}-heading`} className={variant.heading}>Designing a better creative workflow</h4>
                        <p className={variant.metadata}>Creative Team · 1 min read</p>
                      </header>
                      <p data-font-token={`article-${variant.id}-body`} className={variant.body}>
                        A shared creative workspace helps teams stay aligned from the first idea to the final delivery.
                        By bringing project updates, design feedback, and daily tasks into one place, everyone can
                        focus on the work that matters. A clear information hierarchy and consistent visual language
                        make it easier to find information, understand priorities, and collaborate across different devices.
                      </p>
                    </article>
                    <div className={`px-4 ${panelStyle}`}>
                      <table className={`w-full border-collapse text-left tabular-nums ${metadataStyle}`}>
                        <thead><tr className={dividerStyle}>
                          <th scope="col" className="py-2 font-medium">Role</th>
                          <th scope="col" className="py-2 text-right font-medium">Size</th>
                          <th scope="col" className="py-2 text-right font-medium">Line height</th>
                          <th scope="col" className="py-2 text-right font-medium">Weight</th>
                        </tr></thead>
                        <tbody>
                          {["heading", "body", "metadata"].map((role, index) => {
                            const measured = metrics[`article-${variant.id}-${role}`];
                            return (
                              <tr key={role} className={index < 2 ? dividerStyle : ""}>
                                <th scope="row" className="py-2 font-normal capitalize">{role}</th>
                                <td className="py-2 text-right">{measured?.size ?? "…"}</td>
                                <td className="py-2 text-right">{measured?.lineHeight ?? "…"}</td>
                                <td className="py-2 text-right">{measured?.weight ?? "…"}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </section>
                ))}
              </div>
            </section>
          </TabPanel>

          <TabPanel id="reference">
            <section className="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-4 pt-4" aria-labelledby="font-size-reference">
              <header className="flex flex-col gap-1">
                <h2 id="font-size-reference" className={style({ font: "title-lg" })}>Foundation font sizes</h2>
                <p className={metadataStyle}>Adobe design-data reference values for desktop and mobile. Actual rendering may differ according to device and browser settings.</p>
              </header>
              <div className={`overflow-x-auto px-4 ${panelStyle}`}>
                <table className={`w-full border-collapse text-left ${style({ font: "ui-sm" })}`}>
                  <thead><tr className={dividerStyle}>
                    <th scope="col" className="py-3 font-medium">Token</th>
                    <th scope="col" className="py-3 text-right font-medium">Desktop</th>
                    <th scope="col" className="py-3 text-right font-medium">Mobile</th>
                  </tr></thead>
                  <tbody>
                    {foundationSizes.map((size, index) => (
                      <tr key={size.token} className={index < foundationSizes.length - 1 ? dividerStyle : ""}>
                        <th scope="row" className="py-2 font-normal"><code>{size.token}</code></th>
                        <td className="py-2 text-right tabular-nums">{size.desktop} px</td>
                        <td className="py-2 text-right tabular-nums">{size.mobile} px</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </TabPanel>
        </Tabs>
      </div>

      <footer className={`mt-8 flex flex-col gap-2 pt-4 ${metadataStyle}`}>
        <p className={style({ font: "title-sm" })}>Official references</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <Link href="https://react-spectrum.adobe.com/style-macro">React Spectrum Style Macro</Link>
          <Link href="https://spectrum.adobe.com/foundations/typography/typography-system">Adobe typography system</Link>
          <Link href="https://opensource.adobe.com/spectrum-design-data/tokens/typography/">Adobe design tokens</Link>
        </div>
      </footer>
    </Container>
  );
}
