import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { ToggleButton } from "@react-spectrum/s2/ToggleButton";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import css from "./ClientCollection.module.css";

interface CollectionPaginationProps {
  count: number;
  itemLabel: string;
  currentPage: number;
  totalPages: number;
  pageSize: string;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: string) => void;
  compactMobile?: boolean;
}

export default function CollectionPagination({
  count, itemLabel, currentPage, totalPages, pageSize, onPageChange, onPageSizeChange, compactMobile = false,
}: CollectionPaginationProps) {
  const first = count ? (currentPage - 1) * Number(pageSize) + 1 : 0;
  const last = Math.min(count, currentPage * Number(pageSize));
  return <div className={`${css.pagination} ${compactMobile ? css.paginationCompactMobile : ""}`}>
    <span className={`${css.paginationCount} ${style({ font: "body-sm" })}`}>Showing {count ? first + "–" + last : "0"} of {count} {itemLabel}{count !== 1 ? "s" : ""}</span>
    <div className={css.paginationControls}>
    <div className={css.paginationPageSize}><Picker aria-label="Items per page" styles={style({ width: 100, minWidth: 0 })} size="S" selectedKey={pageSize} onSelectionChange={key => onPageSizeChange(String(key))}>
      <PickerItem id="5">5 / page</PickerItem><PickerItem id="10">10 / page</PickerItem><PickerItem id="20">20 / page</PickerItem>
    </Picker></div>
    <nav className={css.paginationNavigation} aria-label="Page navigation">
    <ActionButton size="S" isQuiet aria-label="Previous page" isDisabled={currentPage <= 1} onPress={() => onPageChange(currentPage - 1)}><ChevronLeft /></ActionButton>
    {Array.from({ length: totalPages }, (_, index) => index + 1).map(page => <ToggleButton key={page} size="S" isQuiet isSelected={currentPage === page} aria-label={"Page " + page} onPress={() => onPageChange(page)}>{page}</ToggleButton>)}
    <ActionButton size="S" isQuiet aria-label="Next page" isDisabled={currentPage >= totalPages} onPress={() => onPageChange(currentPage + 1)}><ChevronRight /></ActionButton>
    </nav>
    </div>
  </div>;
}
