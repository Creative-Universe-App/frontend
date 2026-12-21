import FileText from "@react-spectrum/s2/icons/FileText";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Camera from "@react-spectrum/s2/icons/Camera";
import { Button } from "@react-spectrum/s2/Button";
import { Dialog, DialogTrigger, Heading, Content } from "@react-spectrum/s2/Dialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import { deliveryItems } from "./overview.data";
import css from "./Overview.module.css";

const icons = { Design: FileText, Video: Filmstrip, Photo: Camera };

export default function RecentDeliveries() {
  return <CompactSection headingId="odcs-deliveries-heading" title="Recent Deliveries">
    <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}>
      <ul className={css.attentionList} aria-labelledby="odcs-deliveries-heading">
        {deliveryItems.map(item => {
          const Icon = icons[item.service];
          return <li className={css.deliveryRow} key={item.id}>
            <span className={`${css.deliveryThumbnail} ${style({ backgroundColor: "gray-100", borderRadius: "default", color: "neutral-subdued" })}`} aria-hidden="true"><Icon /></span>
            <span className={css.deliveryInfo}>
              <span className={style({ font: "ui" })}>{item.name}</span>
              <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{item.service}</span>
            </span>
            <span className={`${css.deliveryDate} ${style({ font: "ui-sm", color: "neutral-subdued" })}`}><span className="sr-only">Delivery Date: </span>{item.date}</span>
            <DialogTrigger>
              <Button variant="secondary" size="S" aria-label={`Lihat hasil ${item.name}`}>Lihat hasil</Button>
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
  </CompactSection>;
}
