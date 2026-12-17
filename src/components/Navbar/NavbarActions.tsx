import UtilityActions from "./UtilityActions";
import type { NavbarAction } from "./navbar.types";
import AccountMenu from "./AccountMenu";

interface NavbarActionsProps {
  avatarSrc?: string;
  onAction?: (action: NavbarAction) => void;
  persistent?: boolean;
}

export default function NavbarActions({
  avatarSrc,
  onAction,
  persistent,
}: NavbarActionsProps) {
  return (
    <div className="navbar-actions flex items-center gap-3">
      <UtilityActions onAction={onAction} />
      <AccountMenu
        avatarSrc={avatarSrc}
        persistent={persistent}
        onPress={() => onAction?.("profile")}
      />
    </div>
  );
}
