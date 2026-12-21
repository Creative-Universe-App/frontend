"use client";

import type { ReactNode } from "react";
import { SideNavItem, SideNavItemContent, SideNavItemLink, Text } from "@react-spectrum/s2/SideNav";
import { Tooltip, TooltipTrigger } from "@react-spectrum/s2/Tooltip";

export interface NavigationItemProps {
  id: string;
  icon?: ReactNode;
  label: string;
  showTooltip?: boolean;
  isDisabled?: boolean;
  href?: string;
  hasChildItems?: boolean;
  trailing?: ReactNode;
  children?: ReactNode;
}

export function NavigationItem({ id, icon, label, showTooltip, isDisabled, href, hasChildItems, trailing, children }: NavigationItemProps) {
  const content = <>{icon}<Text>{label}</Text></>;
  const link = href ? <SideNavItemLink>{content}</SideNavItemLink> : null;

  return (
    <SideNavItem id={id} href={href} textValue={label} isDisabled={isDisabled} hasChildItems={hasChildItems}>
      <SideNavItemContent>
        {link && showTooltip ? (
          <TooltipTrigger placement="end" delay={350} isDisabled={isDisabled}>
            {link}
            <Tooltip>{label}</Tooltip>
          </TooltipTrigger>
        ) : link ?? content}
        {trailing}
      </SideNavItemContent>
      {children}
    </SideNavItem>
  );
}
