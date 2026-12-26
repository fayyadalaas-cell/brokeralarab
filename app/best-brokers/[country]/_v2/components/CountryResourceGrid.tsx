import Link from "next/link";

import {
  Calculator,
  Layers3,
  Scale,
  ShieldCheck,
  BookOpen,
  ArrowLeft,
} from "lucide-react";

/* =========================================================
   COUNTRY PAGES V2 — RESOURCE LINKS
========================================================= */

const icons = {
  calculator: Calculator,
  layers: Layers3,
  scale: Scale,
  shield: ShieldCheck,
  article: BookOpen,
};

type ResourceItem = {
  title: string;
  href: string;
  icon: keyof typeof icons;
};

type Props = {
  items: ResourceItem[];
};

export default function CountryResourceGrid({
  items,
}: Props) {

  if (!items.length) return null;

  return (

    <div className="my-5 grid grid-cols-2 gap-2.5">

      {items.map((item) => {

        const Icon = icons[item.icon];

        return (

          <Link
            key={item.href}
            href={item.href}
            className="group flex min-w-0 flex-col items-center justify-center gap-2 rounded-[12px] border border-[#dce5ef] bg-[#f5f9ff] px-2 py-3.5 text-center transition-colors hover:border-[#a9caed] hover:bg-[#eaf3ff]"
          >

            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dce5ef] bg-white text-[#176ac8]">

              <Icon
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
              />

            </div>

            <span className="text-[12px] font-extrabold leading-5 text-[#194b92]">

              {item.title}

            </span>

            <ArrowLeft
              size={13}
              className="text-[#176ac8] ltr:rotate-180"
              aria-hidden="true"
            />

          </Link>

        );

      })}

    </div>

  );

}
