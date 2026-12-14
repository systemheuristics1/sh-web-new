import Image from "next/image";
import Link from "next/link";
import { SiteNavData } from "@/data/components/site-nav/SiteNavData";
import PillButton from "@/components/ui/pill-button/PillButton";
import NavbarShell from "./NavbarShell";
import styles from "./navbar.module.css";

export default function Navbar() {
  const { brand, links, cta } = SiteNavData;

  return (
    <NavbarShell>
      <div className={styles.in}>
        <Link href={brand.href} className={styles.logo}>
          <Image
            src={brand.logo.src}
            alt={brand.logo.alt}
            width={brand.logo.width}
            height={brand.logo.height}
            className={styles.mark}
            priority
          />
          {brand.name}
        </Link>

        <nav className={styles.links} aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <PillButton href={cta.href} size="sm" prefetch={false}>
          {cta.label}
        </PillButton>
      </div>
    </NavbarShell>
  );
}
