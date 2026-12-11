import Link from "next/link";

export default function StartNowLink({ mobile = false }: { mobile?: boolean }) {
  return (
    <Link
      href="/contact"
      className={`inline-flex items-center justify-center rounded-lg bg-blue-800 px-4 py-2 text-xs font-medium text-white transition duration-200 hover:-translate-scale-102 hover:bg-blue-900 ${mobile ? "w-full" : "shrink-0"}`}
    >
      Start Now
    </Link>
  );
}
