import { PageHeader } from "@/components/PageHeader";
import { Card, CardPreview, Content, Text } from "@react-spectrum/s2/Card";
import { Button } from "@react-spectrum/s2/Button";
import { Badge } from "@react-spectrum/s2/Badge";
import { ComboBox, ComboBoxItem } from "@react-spectrum/s2/ComboBox";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Radio, RadioGroup, ToggleButton, ToggleButtonGroup } from "react-aria-components";
import { useState } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import { requestTypes } from "./odcs.data";
import DesignerDetail from "./DesignerDetail";
import css from "./RequestWizard.module.css";

const services = [
  { id: "design", name: "Design", description: "Graphic design and visual communication." },
  { id: "video-photo", name: "Video & Photo", description: "Video production and photography." },
];

const productionAccounts = [
  "Jhonny Thio (P3)",
  "JETE Smart (P2)",
  "JEVE (P2)",
  "JETE Peripheral (P3)",
  "Doran Gadget (P1)",
  "JETE-X (P2)",
  "JETE (P1)",
  "JETE Run (P3)",
  "Marketplace (P2)",
  "Petunjuk Penggunaan JETE (P3)",
  "JETE Popstyle (P1)",
  "JETE Global (P2)",
  "JETE Enterprise (P3)",
  "JETE Mobacc (P3)",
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

const scrollTestCategories = Array.from({ length: 75 }, (_, index) => {
  const number = index + 1;
  return {
    id: `demo-${number}`,
    label: number % 3 === 0 ? `Materi promosi digital ${number}` : `Kategori ${number}`,
    description: "Sample category for testing the design request preview.",
  };
});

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
  ...scrollTestCategories,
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
  const [account, setAccount] = useState("");
  const [categorySearch, setCategorySearch] = useState("");
  const [category, setCategory] = useState("");
  const [designer, setDesigner] = useState("");
  const [step, setStep] = useState<"service" | "account" | "category" | "designer">("service");
  const selectedCategory = designCategories.find(item => item.id === category);

  const query = categorySearch.trim().toLocaleLowerCase();
  const filteredCategories = designCategories.filter(({ label, description }) =>
    `${label} ${description}`.toLocaleLowerCase().includes(query)
  );

  function selectCategory(nextCategory: string) {
    if (nextCategory !== category) setDesigner("");
    setCategory(nextCategory);
  }

  return (
    <div className={css.wizard} lang="en">
      {step === "service" && (
        <>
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
            <Button variant="accent" isDisabled={!service} onPress={() => setStep(service === "design" ? "category" : "account")}>Continue</Button>
          </div>
        </>
      )}
      {step === "account" && (
        <div className={`${css.category} ${css.account}`} lang="id">
          <PageHeader title="Akun" />
          <div className={css.categoryLayout}>
            <RadioGroup aria-label="Akun" className={css.categoryCards} value={account} onChange={setAccount}>
              {productionAccounts.map(name => (
                <Radio key={name} value={name} className={state => `${css.option} ${optionStyle(state)}`}>
                  <Card size="M" styles={style({ width: "full" })}>
                    <Content>
                      <Text slot="title">{name}</Text>
                    </Content>
                  </Card>
                </Radio>
              ))}
            </RadioGroup>
          </div>
          <div className={css.stepActions} lang="en">
            <Button variant="secondary" onPress={() => setStep("service")}>Back</Button>
            <Button variant="accent" isDisabled>Continue</Button>
          </div>
        </div>
      )}
      {step === "category" && (
        <>
          <PageHeader title="Select a Category" subtitle="Choose the category that best fits your design request." />
          <section className={css.category} aria-labelledby="design-category-heading">
            <SectionHeader title="Design Category" headingId="design-category-heading" />
            <div className={css.categoryLayout}>
              <div className={css.categorySearch}>
                <ComboBox aria-label="Design Category" placeholder="Search categories" selectedKey={category || null}
                  onSelectionChange={key => selectCategory(key == null ? "" : String(key))} styles={style({ width: "full" })}>
                  {designCategories.map(item => <ComboBoxItem key={item.id} id={item.id}>{item.label}</ComboBoxItem>)}
                </ComboBox>
              </div>
              <div className={css.categoryCatalog}>
                <SearchField size="XL" aria-label="Search categories" placeholder="Search categories"
                  value={categorySearch} onChange={setCategorySearch} styles={style({ width: "full" })} />
                <div className={css.categoryResults}>
                  {filteredCategories.length === 0 ? (
                    <p role="status" className={detailLabel}>No categories found. Try another keyword.</p>
                  ) : (
                    <ToggleButtonGroup
                      aria-labelledby="design-category-heading"
                      className={css.categoryCards}
                      selectionMode="single"
                      selectedKeys={category ? [category] : []}
                      onSelectionChange={keys => selectCategory(String([...keys][0] ?? ""))}
                    >
                      {filteredCategories.map(item => (
                        <ToggleButton key={item.id} id={item.id} className={state => `${css.option} ${optionStyle(state)}`}>
                          <Card
                            size="M"
                            density="spacious"
                            variant={category === item.id ? "primary" : "tertiary"}
                            styles={style({ width: "full" })}
                          >
                            <Content>
                              <Text slot="title">{item.label}</Text>
                            </Content>
                          </Card>
                        </ToggleButton>
                      ))}
                    </ToggleButtonGroup>
                  )}
                </div>
              </div>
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
            </div>
          </section>
          <div className={css.stepActions}>
            <Button variant="secondary" onPress={() => setStep("service")}>Back</Button>
            <Button variant="accent" isDisabled={!selectedCategory} onPress={() => setStep("designer")}>Continue</Button>
          </div>
        </>
      )}
      {step === "designer" && (
        <>
          <PageHeader title="Select a Designer" subtitle={`Choose a designer for ${selectedCategory?.label ?? "your design request"}.`} />
          <section className={css.category} aria-labelledby="designer-heading">
            <SectionHeader title="Designer" headingId="designer-heading" />
            <ComboBox aria-label="Designer" placeholder="Select a designer" selectedKey={designer || null}
              onSelectionChange={key => setDesigner(key == null ? "" : String(key))} styles={style({ width: "full" })}>
              {requestTypes.design.assignees.map(name => <ComboBoxItem key={name} id={name}>{name}</ComboBoxItem>)}
            </ComboBox>
            <DesignerDetail key={designer} name={designer} />
          </section>
          <div className={css.stepActions}>
            <Button variant="secondary" onPress={() => setStep("category")}>Back</Button>
            <Button variant="accent" isDisabled>Continue</Button>
          </div>
        </>
      )}
    </div>
  );
}
