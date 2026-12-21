import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export const overviewSurface = style({
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: { default: "gray-200", forcedColors: "ButtonBorder" },
  borderRadius: "default",
  backgroundColor: "base",
});
