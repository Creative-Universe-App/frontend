import type { ReactNode } from "react";
import { Badge } from "@react-spectrum/s2/Badge";
import { Divider } from "@react-spectrum/s2/Divider";
import { Disclosure, DisclosureTitle, DisclosurePanel } from "@react-spectrum/s2/Disclosure";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface ComponentPreviewProps {
  name: string;
  headingLevel?: 3 | 4;
  path: string;
  children: ReactNode;
  api?: readonly (readonly [name: string, type: string, description: string])[];
  apiNote?: string;
  components?: readonly string[];
  spectrumComponents?: readonly string[];
  reactAriaComponents?: readonly string[];
}

export default function ComponentPreview({ name, headingLevel = 3, path, children, api, apiNote, components, spectrumComponents = [], reactAriaComponents = [] }: ComponentPreviewProps) {
  return (
    <section aria-label={`${name} component`}>
      <Disclosure isQuiet size="M" density="compact" styles={style({ width: "full" })}>
        <DisclosureTitle level={headingLevel}>{name}</DisclosureTitle>
        <DisclosurePanel>
      <div>{children}</div>
      <Divider size="S" />
      <div className="mt-2">
        <Disclosure isQuiet size="M" density="compact" styles={style({ width: "full" })}>
          <DisclosureTitle level={headingLevel + 1}>Location</DisclosureTitle>
          <DisclosurePanel>
            <code className={`break-all text-[10px] ${style({ color: "gray-700" })}`}>{path.replace(/^src\/components\//, "")}</code>
          </DisclosurePanel>
        </Disclosure>
        {components && components.length > 0 && <Disclosure isQuiet size="M" density="compact" styles={style({ width: "full" })}>
          <DisclosureTitle level={headingLevel + 1}>Structure</DisclosureTitle>
          <DisclosurePanel>
            <div className="flex flex-wrap items-start gap-2">
              {components.map(component => <Badge key={component} variant={spectrumComponents.includes(component) ? "blue" : reactAriaComponents.includes(component) ? "green" : "neutral"} fillStyle="subtle">{component}</Badge>)}
            </div>
          </DisclosurePanel>
        </Disclosure>}
      {api && api.length > 0 && (
          <Disclosure isQuiet size="M" density="compact" styles={style({ width: "full" })}>
            <DisclosureTitle level={headingLevel + 1}>API</DisclosureTitle>
            <DisclosurePanel>
              {apiNote && <p className={style({ font: "body-sm", color: "gray-700" })}>{apiNote}</p>}
              {api.length > 0 && <div className="w-full min-w-0">
                <table className="w-full table-fixed border-collapse text-left text-[11px] leading-snug md:text-sm">
                  <thead>
                    <tr>
                      <th scope="col" className="w-[26%] px-1 py-2">Prop</th>
                      <th scope="col" className="w-[34%] px-1 py-2">Tipe</th>
                      <th scope="col" className="w-[40%] px-1 py-2">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {api.map(([prop, type, description]) => (
                      <tr key={prop}>
                        <th scope="row" className="break-all px-1 py-2 align-top font-bold"><code>{prop}</code></th>
                        <td className="break-words px-1 py-2 align-top"><code>{type}</code></td>
                        <td className="break-words px-1 py-2 align-top">{description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>}
            </DisclosurePanel>
          </Disclosure>
      )}
      </div>
        </DisclosurePanel>
      </Disclosure>
      <Divider size="S" />
    </section>
  );
}
