import Link from "next/link";
import clsx from "clsx";

const links = [
  /*{
    href: "https://xxii.konferencia.simonyi.bme.hu/",
    label: "XXII. Konferencia",
  },
  {
    href: "https://xxi.konferencia.simonyi.bme.hu/",
    label: "XXI. Konferencia",
  },
  {
    href: "https://xx.konferencia.simonyi.bme.hu/",
    label: "XX. Konferencia",
  },
  {
    href: "/presentations",
    label: "előadások",
  },
  {
    href: "/map",
    label: "térkép",
  },
  {
    href: "/giveaway",
    label: "nyereményjáték",
  },
  {
    href: "/register",
    label: "regisztráció",
  },*/
  {
    href: "/contact",
    label: "Kapcsolat",
  },
];

interface NavbarItemsProps {
  mobile?: boolean;
  onLinkClick?: () => void;
}

export function NavbarItems({ mobile = false, onLinkClick }: NavbarItemsProps) {
  const linkClassName = clsx(
    "font-redaction tracking-tight leading-none transition-colors duration-150 select-none",
    "text-[#243031] hover:text-white active:text-white focus-visible:text-white",
    "[paint-order:stroke_fill] hover:[-webkit-text-stroke-color:#243031] active:[-webkit-text-stroke-color:#243031] focus-visible:[-webkit-text-stroke-color:#243031]",
    "focus-visible:outline-none",
    mobile
      ? "text-[34px] [-webkit-text-stroke:10px_#FFFFFF]"
      : "text-[20px] lg:text-[22px] [-webkit-text-stroke:8px_#FFFFFF]"
  );

  return (
    <div
      className={clsx(
        "flex",
        mobile
          ? "flex-col items-start gap-4 mt-5"
          : "flex-row items-center gap-6 lg:gap-8"
      )}
    >
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          onClick={onLinkClick}
          className={linkClassName}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
