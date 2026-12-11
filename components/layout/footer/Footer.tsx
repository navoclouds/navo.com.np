import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import {
  contact,
  footNavigations,
  navigations,
  socialMedia,
} from "@/data/layout/navigations";

type NavLink = {
  label: string;
  href: string;
};

type ContactItem = {
  type: string;
  value: string;
};

const SOCIAL_META: Record<string, { label: string; icon: IconType }> = {
  linkedin: { label: "LinkedIn", icon: FaLinkedinIn },
  github: { label: "GitHub", icon: FaGithub },
  twitter: { label: "X", icon: FaXTwitter },
  x: { label: "X", icon: FaXTwitter },
  facebook: { label: "Facebook", icon: FaFacebookF },
  instagram: { label: "Instagram", icon: FaInstagram },
  youtube: { label: "YouTube", icon: FaYoutube },
};

function getQuickLinks(): NavLink[] {
  const topLevelNav: NavLink[] = Object.entries(navigations).flatMap(
    ([label, value]) =>
      typeof value === "string" ? [{ label, href: value }] : [],
  );

  const extraLinks: NavLink[] = Object.entries(footNavigations).map(
    ([label, href]) => ({ label, href }),
  );

  const homeLink = extraLinks.filter((link) => link.href === "/");
  const otherExtraLinks = extraLinks.filter((link) => link.href !== "/");

  const seen = new Set<string>();
  return [...homeLink, ...topLevelNav, ...otherExtraLinks].filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}

function getSolutionLinks(): NavLink[] {
  return Object.entries(navigations["Our Solutions"]).map(([label, href]) => ({
    label,
    href,
  }));
}

function getContactItems(): ContactItem[] {
  return Object.entries(contact).flatMap(([type, rawValue]) =>
    rawValue
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((value) => ({ type: type.toLowerCase(), value })),
  );
}

function getContactHref(type: string, value: string): string | null {
  if (type === "phone") return `tel:${value.replace(/\s+/g, "")}`;
  if (type === "email") return `mailto:${value}`;
  if (value.startsWith("http://") || value.startsWith("https://")) return value;
  return null;
}

function FooterLinkItem({ label, href }: NavLink) {
  const isExternal = href.startsWith("http://") || href.startsWith("https://");

  return (
    <li>
      <Link
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="group inline-flex items-center gap-1 text-sm text-slate-600 transition-colors hover:text-blue-700"
      >
        <span>{label}</span>
        {isExternal && (
          <ArrowUpRight
            className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-blue-700"
            aria-hidden="true"
          />
        )}
      </Link>
    </li>
  );
}

function ContactIcon({ type }: { type: string }) {
  const className =
    "h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-blue-700";
  if (type === "phone")
    return <Phone className={className} aria-hidden="true" />;
  if (type === "email")
    return <Mail className={className} aria-hidden="true" />;
  if (type === "website")
    return <Globe className={className} aria-hidden="true" />;
  return <MapPin className={className} aria-hidden="true" />;
}

export default function Footer() {
  const quickLinks = getQuickLinks();
  const solutionLinks = getSolutionLinks();
  const contactItems = getContactItems();
  const socialEntries = Object.entries(socialMedia);
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-gray-50 px-6 py-16 sm:px-8">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Column 1: Brand, brief, and copyright */}
        <div className="flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <Link href="/" aria-label="Navo home" className="w-fit">
              <Image
                src="/Logo.webp"
                alt="Navo"
                width={112}
                height={42}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600">
              Product engineering partner from Nepal building modern websites,
              custom software, mobile apps, and AI solutions.
            </p>
          </div>

          <p className="text-xs text-slate-400">
            &copy; {year} Navo. All rights reserved.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <nav aria-label="Quick links" className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
            Quick Links
          </h2>
          <ul className="flex flex-col gap-2.5">
            {quickLinks.map((link) => (
              <FooterLinkItem key={link.href} {...link} />
            ))}
          </ul>
        </nav>

        {/* Column 3: Our Solutions */}
        <nav aria-label="Our solutions" className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
            Our Solutions
          </h2>
          <ul className="flex flex-col gap-2.5">
            {solutionLinks.map((link) => (
              <FooterLinkItem key={link.href} {...link} />
            ))}
          </ul>
        </nav>

        {/* Column 4: Contact & social icons */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Contact
            </h2>
            <ul className="flex flex-col gap-2.5">
              {contactItems.map(({ type, value }) => {
                const href = getContactHref(type, value);
                const isExternal = href?.startsWith("http") ?? false;

                return (
                  <li key={`${type}-${value}`}>
                    {href ? (
                      <a
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-2.5 text-sm text-slate-600 transition-colors hover:text-blue-700"
                      >
                        <ContactIcon type={type} />
                        <span className="break-all">{value}</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2.5 text-sm text-slate-600">
                        <ContactIcon type={type} />
                        <span>{value}</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {socialEntries.length > 0 && (
            <div className="flex flex-col gap-2.5">
              <h3 className="text-xs font-medium text-slate-500">Find us on</h3>
              <div className="flex flex-wrap items-center gap-2">
                {socialEntries.map(([platform, url]) => {
                  const meta = SOCIAL_META[platform.toLowerCase()];
                  const label =
                    meta?.label ??
                    platform.charAt(0).toUpperCase() + platform.slice(1);
                  const Icon = meta?.icon;

                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-200 hover:text-blue-700"
                    >
                      {Icon ? (
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Globe className="h-4 w-4" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
