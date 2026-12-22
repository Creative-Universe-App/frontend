import FileText from "@react-spectrum/s2/icons/FileText";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Camera from "@react-spectrum/s2/icons/Camera";
import { Button } from "react-aria-components";
import { Button as SpectrumButton } from "@react-spectrum/s2/Button";
import { Dialog, DialogTrigger, Heading, Content } from "@react-spectrum/s2/Dialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import { deliveryItems } from "./overview.data";
import { overviewSurface } from "./overview.styles";
import css from "./Overview.module.css";

const icons = { Design: FileText, Video: Filmstrip, Photo: Camera };

export default function RecentDeliveries() {
  return <CompactSection headingId="odcs-deliveries-heading" title="Recent Deliveries">
    <div className={`${css.deliveryContainer} ${overviewSurface}`}>
      <ul className={css.deliveryList} aria-labelledby="odcs-deliveries-heading">
        {deliveryItems.map(item => {
          const Icon = icons[item.service];
          return <li key={item.id}>
            <DialogTrigger>
              <Button className={css.deliveryCard} aria-label={`Lihat hasil ${item.name}`}>
                <span className={`${css.deliveryThumbnail} ${style({ backgroundColor: "gray-100", borderRadius: "default", color: "neutral-subdued" })}`} aria-hidden="true"><Icon /></span>
                <span className={css.deliveryInfo}>
                  <span className={style({ font: "ui", fontWeight: "medium" })}>{item.name}</span>
                  <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{item.service} · {item.date}</span>
                </span>
              </Button>
              <Dialog size="S" isDismissible>
                <Heading slot="title">Detail hasil</Heading>
                <Content>
                  <div className="flex flex-col gap-3">
                    <p className={style({ font: "heading-sm" })}>{item.name}</p>
                    <p className={style({ font: "body-sm" })}>{item.service} · {item.date}</p>
                    <p className={style({ font: "body" })}>{item.result}</p>
                    <p className={style({ font: "body-sm", color: "neutral-subdued" })}>Data contoh. File hasil belum terhubung.</p>
                  </div>
                </Content>
              </Dialog>
            </DialogTrigger>
          </li>;
        })}
      </ul>
    </div>
    <div className="self-end">
      <DialogTrigger>
        <SpectrumButton size="S" variant="secondary">View All</SpectrumButton>
        <Dialog size="M" isDismissible>
          <Heading slot="title">Recent Deliveries</Heading>
          <Content>
            <ul className="m-0 list-none p-0">
              {deliveryItems.map(item => <li key={item.id} className="py-2">
                <p className={style({ font: "ui", fontWeight: "medium" })}>{item.name}</p>
                <p className={style({ font: "ui-sm", color: "neutral-subdued" })}>{item.service} · {item.date}</p>
                <p className={style({ font: "body-sm" })}>{item.result}</p>
              </li>)}
            </ul>
            <p className={style({ font: "body-sm", color: "neutral-subdued" })}>Data contoh. File hasil belum terhubung.</p>
          </Content>
        </Dialog>
      </DialogTrigger>
    </div>
  </CompactSection>;
}
