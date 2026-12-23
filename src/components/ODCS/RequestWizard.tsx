import { PageHeader } from "@/components/PageHeader";
import { Card, CardPreview, Content, Text } from "@react-spectrum/s2/Card";
import { Button } from "@react-spectrum/s2/Button";
import { Badge } from "@react-spectrum/s2/Badge";
import { ComboBox, ComboBoxItem } from "@react-spectrum/s2/ComboBox";
import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Radio, RadioGroup } from "react-aria-components";
import { useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { requestTypes } from "./odcs.data";
import DesignerDetail from "./DesignerDetail";
import css from "./RequestWizard.module.css";

const services = [
  { id: "design", name: "Design", description: "Graphic design and visual communication." },
  { id: "video-photo", name: "Video & Photo", description: "Video production and photography." },
];

const categoryDescriptions: Record<string, string> = {
  social: "Visual content for social media channels.",
  print: "Design materials intended for print.",
  identity: "Visual elements that express a brand or identity.",
};

const categoryExamples: Record<string, string[]> = {
  social: ["Social media posts", "Stories"],
  print: ["Flyers", "Printed handouts"],
  identity: ["Logos", "Brand guidelines"],
  presentation: ["Pitch decks", "Presentation templates"],
  illustration: ["Editorial illustrations", "Campaign illustrations"],
  infographic: ["Charts", "Visual explainers"],
  packaging: ["Product labels", "Packaging layouts"],
  poster: ["Event posters", "Campaign posters"],
  brochure: ["Product brochures", "Information leaflets"],
  banner: ["Website banners", "Event banners"],
  advertising: ["Display ads", "Social media ads"],
  email: ["Email campaigns", "Newsletter layouts"],
  event: ["Event backdrops", "Promotional materials"],
  publication: ["Magazine layouts", "Report layouts"],
  signage: ["Directional signs", "Location markers"],
};

const designCategories = [
  ...requestTypes.design.categories.map(item => ({ ...item, description: categoryDescriptions[item.id] ?? "" })),
  { id: "presentation", label: "Presentasi", description: "Presentation slides and visual layouts." },
  { id: "illustration", label: "Ilustrasi", description: "Custom illustrations for visual communication." },
  { id: "infographic", label: "Infografis", description: "Visual explanations of data and information." },
  { id: "packaging", label: "Kemasan", description: "Visual design for product packaging." },
  { id: "poster", label: "Poster", description: "Poster designs for digital or print use." },
  { id: "brochure", label: "Brosur", description: "Brochures and other folded information materials." },
  { id: "banner", label: "Banner", description: "Banner designs for digital or physical displays." },
  { id: "advertising", label: "Iklan digital", description: "Creative visuals for digital advertising." },
  { id: "email", label: "Email dan newsletter", description: "Visual layouts for emails and newsletters." },
  { id: "event", label: "Materi acara", description: "Visual materials for events and activities." },
  { id: "publication", label: "Publikasi dan editorial", description: "Layouts and visuals for publications and editorial content." },
  { id: "signage", label: "Signage", description: "Signs and visual wayfinding materials." },
];

const optionStyle = style<{ isSelected: boolean; isFocusVisible: boolean }>({
  borderRadius: "lg",
  cursor: "pointer",
  outlineColor: { default: "gray-1000", isFocusVisible: "focus-ring", forcedColors: "Highlight" },
  outlineStyle: { default: "none", isSelected: "solid", isFocusVisible: "solid" },
  outlineWidth: 2,
  outlineOffset: { default: 0, isFocusVisible: 2 },
});
const detailLabel = style({ font: "body-sm", color: "neutral-subdued" });
const detailValue = style({ font: "body-sm", color: "neutral" });
const detailHeading = style({ font: "title-sm", color: "neutral" });

export default function RequestWizard() {
  const [service, setService] = useState("");
  const [category, setCategory] = useState("");
  const [designer, setDesigner] = useState("");
  const [step, setStep] = useState<"service" | "design">("service");
  const selectedCategory = designCategories.find(item => item.id === category);

  return (
    <div className={css.wizard} lang="en">
      {step === "design" ? (
        <>
        <PageHeader title="Category & Designer" subtitle="Select the design category and an eligible designer." />
        <section className={css.category} aria-labelledby="design-category-heading">
          <SectionHeader title="Design Category" headingId="design-category-heading" />
          <ComboBox aria-label="Design Category" placeholder="Search categories" selectedKey={category || null}
            onSelectionChange={key => {
              const nextCategory = key == null ? "" : String(key);
              if (nextCategory !== category) setDesigner("");
              setCategory(nextCategory);
            }} styles={style({ width: "full" })}>
            {designCategories.map(item => <ComboBoxItem key={item.id} id={item.id}>{item.label}</ComboBoxItem>)}
          </ComboBox>
          <Card size="L" variant="tertiary" styles={style({ width: "full" })}>
            {selectedCategory ? <>
            <Content>
              <Text slot="title">{selectedCategory.label}</Text>
              <Text slot="description">{selectedCategory.description}</Text>
            </Content>
            <div className={css.examples}>
              {categoryExamples[selectedCategory.id]?.map(example => <Badge key={example} variant="neutral" fillStyle="subtle">{example}</Badge>)}
            </div>
            <div className={css.details}>
              <Divider size="S" />
              <dl className={css.productionDetails}>
                {["Priority", "SLA", "Revision"].map(label => <div className={css.productionRow} key={label}>
                  <dt className={detailLabel}>{label}</dt>
                  <dd className={detailValue}>-</dd>
                </div>)}
              </dl>
              <Divider size="S" />
              <div className={css.detail}>
                <h3 className={detailHeading}>Brief Requirements</h3>
                <ul className={`${css.requirements} ${detailValue}`}>
                  <li>Objective and context</li>
                  <li>Deliverables and format</li>
                  <li>Source materials and references</li>
                </ul>
              </div>
            </div>
            </> : <Content>
              <Text slot="title">No category selected</Text>
              <Text slot="description">Select a category to see its details.</Text>
            </Content>}
          </Card>
        </section>
        <section className={css.category} aria-labelledby="designer-heading">
          <SectionHeader title="Designer" headingId="designer-heading" />
          <ComboBox aria-label="Designer" placeholder={category ? "Select a designer" : "Select a category first"}
            isDisabled={!category} selectedKey={designer || null}
            onSelectionChange={key => setDesigner(key == null ? "" : String(key))} styles={style({ width: "full" })}>
            {requestTypes.design.assignees.map(name => <ComboBoxItem key={name} id={name}>{name}</ComboBoxItem>)}
          </ComboBox>
          <DesignerDetail key={designer} name={designer} />
        </section>
        <div className={css.stepActions}>
          <Button variant="secondary" onPress={() => setStep("service")}>Back</Button>
          <Button variant="accent" isDisabled>Continue</Button>
        </div>
        </>
      ) : <>
      <PageHeader title="What do you need?" subtitle="Select a creative service to get started." />
      <RadioGroup aria-label="Creative service" className={css.services} value={service} onChange={setService}>
        {services.map(service => (
          <Radio key={service.id} value={service.id} className={state => `${css.option} ${optionStyle(state)}`}>
            <Card size="L" styles={style({ width: "full" })}>
              <CardPreview>
                <div aria-hidden="true" className={`${css.preview} ${style({ backgroundColor: "gray-100" })}`} />
              </CardPreview>
              <Content>
                <Text slot="title">{service.name}</Text>
                <Text slot="description">{service.description}</Text>
              </Content>
            </Card>
          </Radio>
        ))}
      </RadioGroup>
      <div className={css.actions}>
        <Button variant="accent" isDisabled={!service} onPress={() => { if (service === "design") setStep("design"); }}>Continue</Button>
      </div>
      </>}
    </div>
  );
}
