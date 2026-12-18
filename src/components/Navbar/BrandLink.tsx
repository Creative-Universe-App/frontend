import Image from "next/image";
import Link from "next/link";
import appBrand from "../../../public/brand/app-brand.svg";
import { useTheme } from "@/providers/ThemeProvider";

export default function BrandLink() {
  const { isDarkMode } = useTheme();
  return (
    <Link href="/" aria-label="Creative Universe">
      <Image src={appBrand} width={32} height={32} alt="" loading="eager" className={`block size-8 ${isDarkMode ? "invert" : ""}`} unoptimized />
    </Link>
  );
}
