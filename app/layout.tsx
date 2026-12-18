import "./globals.css";
import Link from "next/link";
import Image from "next/image";

import { Fredoka, Figtree } from "next/font/google";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600"],
});
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${figtree.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="w-full border-b border-gray-200">
          <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-3 py-3 sm:px-6 sm:py-4">
            <Link
              href="/"
              className="flex shrink-0 items-center"
              aria-label="Shroomstead home"
            >
              <Image
                src="/icon.svg"
                alt="shroomstead logomark"
                width={40}
                height={40}
                sizes="(max-width: 640px) 24px, 32px"
                className="h-16 w-16 sm:h-18 sm:w-18"
              />
              <span className="pl-5 text-xl  font-display">Shroomstead</span>
            </Link>
            <div className="ml-auto flex flex-wrap justify-end gap-x-3 gap-y-2 text-sm sm:gap-x-4 sm:text-base">
              <Link href="/properties" className="whitespace-nowrap">
                Landlord Dashboard
              </Link>
              <Link href="/tenant" className="whitespace-nowrap">
                Tenant Dashboard
              </Link>
              <Link href="/sign-in" className="whitespace-nowrap">
                Sign in
              </Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6">
          {children}
        </main>
      </body>
    </html>
  );
}
