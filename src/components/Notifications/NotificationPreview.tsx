import { Image } from "@react-spectrum/s2/Image";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import OpenIn from "@react-spectrum/s2/icons/OpenIn";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { ProjectPreview } from "./notifications.types";
import styles from "./NotificationPreview.module.css";

const previewStyle = style({backgroundColor: "layer-2", borderRadius: "default", padding: 8, display: "flex", flexDirection: "column", gap: 8});
const imagesStyle = style({display: "flex", gap: 8});
const thumbnailStyle = style({flexGrow: 1, flexBasis: 0, minWidth: 0});
const imageStyle = style({width: "full", borderRadius: "default"});
const footerStyle = style({display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8});
const titleStyle = style({font: "title-xs"});
const detailStyle = style({font: "detail-sm", color: "gray-700"});

export default function NotificationPreview({id, project, isCompact = false, referenceImages, referenceTitle, hidden = false}: {
  id?: string;
  project: ProjectPreview;
  isCompact?: boolean;
  referenceImages?: string[];
  referenceTitle?: string;
  hidden?: boolean;
}) {
  if (isCompact) {
    const images = (referenceImages ?? project.images).slice(0, 4);
    const title = referenceTitle ?? project.title;
    const openIcon = (
      <svg className={`spectrum-Icon spectrum-Icon--sizeS right-icon ${styles.rightIcon}`} viewBox="0 0 36 36" focusable="false" aria-hidden="true" fill="currentColor">
      <path d="M30 17.5V30H6V6h12.5a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5H3a1 1 0 0 0-1 1v30a1 1 0 0 0 1 1h30a1 1 0 0 0 1-1V17.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5z" />
      <path d="M23.54 2.853l3.389 3.389-9.546 9.546a.5.5 0 0 0 0 .707l2.117 2.122a.5.5 0 0 0 .707 0l9.546-9.546 3.389 3.389a.5.5 0 0 0 .858-.353V2H23.893a.5.5 0 0 0-.353.853z" />
      </svg>
    );
    return (
      <div id={id} className={`multiple-icons-wrapper ${styles.wrapper}`} hidden={hidden} tabIndex={hidden ? undefined : 0}>
        {!hidden && (
          <div className={`comment-wrapper ${styles.card}`}>
            <div className={`comment-container ${styles.images}`}>
              {images.map((src, index) => (
                <div className={`comment-icon ${styles.thumbnail}`} key={index}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" aria-hidden="true"
                    onError={event => {
                      const fallback = project.images[index];
                      if (fallback && event.currentTarget.getAttribute("src") !== fallback) {
                        event.currentTarget.src = fallback;
                      }
                    }} />
                </div>
              ))}
            </div>
            <div className={`comment-footer ${styles.footer}`}>
              <svg className={`spectrum-Icon spectrum-Icon--sizeS left-icon ${styles.leftIcon}`} viewBox="0 0 36 36" focusable="false" aria-hidden="true" fill="currentColor">
                <path d="M22.325 21.547v-2.224a1.539 1.539 0 0 1 .392-.993A11.746 11.746 0 0 0 25.388 11c0-5.547-2.942-8.647-7.387-8.647s-7.47 3.222-7.47 8.647a11.873 11.873 0 0 0 2.8 7.329 1.54 1.54 0 0 1 .392.993v2.214a1.528 1.528 0 0 1-1.333 1.542c-8.931.777-10.326 6.886-10.326 9.3 0 .268.032 1.321.051 1.585h31.857S34 32.642 34 32.374c0-2.309-1.577-8.4-10.346-9.286a1.535 1.535 0 0 1-1.329-1.541z" />
              </svg>
              <div className={`footer-content-text ${styles.footerText}`}><span>{title}</span></div>
              {project.href ? (
                <a href={project.href} aria-label={`Open ${title}`}>{openIcon}</a>
              ) : openIcon}
            </div>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className={previewStyle}>
      <div className={imagesStyle}>
        {project.images.map((src, index) => (
          <div key={src} className={thumbnailStyle}>
            <Image src={src} alt={`Project preview ${index + 1}`} width={160} height={160}
              styles={imageStyle} />
          </div>
        ))}
      </div>
      <div className={footerStyle}>
        <span className={titleStyle}>{project.title}</span>
        {project.href ? (
          <LinkButton size="S" variant="secondary" href={project.href} aria-label={`Open ${project.title}`}>
            <OpenIn />
          </LinkButton>
        ) : (
          <span className={detailStyle}>Preview only</span>
        )}
      </div>
    </div>
  );
}
