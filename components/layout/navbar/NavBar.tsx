import Image from "next/image";
import Link from "next/link";
import DropDown from "./DropDown";
import { navigations } from "@/data/layout/navigations";
import StartNowLink from "./StartNowLink";

function DropdownLinks({ links }: { links: Record<string, string> }) {
  return Object.entries(links).map(([label, href]) => (
    <Link
      key={href}
      href={href}
      className="block rounded px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 hover:text-blue-700"
    >
      {label}
    </Link>
  ));
}

export default function NavBar() {
  return (
    <header className="fixed w-full top-0 z-40 px-8 py-2 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between"
      >
        <Link href="/" aria-label="Navo home" className="shrink-0">
          <Image
            src="/Logo.webp"
            alt="Navo"
            width={112}
            height={42}
            priority
            className="h-8 w-auto object-contain"
          />
        </Link>

        <div className="hidden items-center gap-1 sm:flex">
          {Object.entries(navigations).map(([name, value]) =>
            typeof value === "string" ? (
              <Link
                key={name}
                href={value}
                className="px-3 py-2 text-sm text-slate-700 hover:text-blue-700"
                target={value?.includes("https://") ? "_blank" : undefined}
              >
                {name}
              </Link>
            ) : (
              <DropDown key={name} name={name}>
                <DropdownLinks links={value} />
              </DropDown>
            ),
          )}
          <div className="pl-8">
            <StartNowLink />
          </div>
        </div>

        <details className="group relative md:hidden">
          <summary
            aria-label="Toggle navigation"
            className="cursor-pointer list-none rounded px-3 py-2 text-slate-700 hover:bg-slate-100 [&::-webkit-details-marker]:hidden"
          >
            <span aria-hidden="true" className="text-xl">
              ☰
            </span>
          </summary>
          <div className="absolute right-0 top-full mt-2 flex w-64 flex-col gap-1 rounded-md border border-slate-200 bg-white p-3 shadow-md">
            {Object.entries(navigations).map(([name, value]) =>
              typeof value === "string" ? (
                <Link
                  key={name}
                  href={value}
                  className="rounded px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  {name}
                </Link>
              ) : (
                <details key={name} className="group/dropdown">
                  <summary className="cursor-pointer list-none rounded px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 [&::-webkit-details-marker]:hidden">
                    {name} <span aria-hidden="true">⌄</span>
                  </summary>
                  <div className="pl-2">
                    <DropdownLinks links={value} />
                  </div>
                </details>
              ),
            )}
            <div className="pl-8">
              <StartNowLink mobile />
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
}
