import Image from "next/image";
import Link from "next/link";

import type { Broker } from "../lib/types";

import {
  brokerHref,
  realHref,
} from "../lib/brokerUtils";

export default function SponsoredPlacement({
  broker,
}: {
  broker: Broker;
}) {
  return (
    <aside className="rounded-[18px] border border-blue-100 bg-[#f0f6ff] p-4 sm:p-5">

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

        <div className="relative flex h-12 w-28 shrink-0 items-center justify-center">
          {broker.logo ? (
            <Image
              src={broker.logo}
              alt={`شعار ${broker.name}`}
              fill
              sizes="112px"
              className="object-contain"
            />
          ) : (
            <span className="font-black text-[#102a4a]">
              {broker.name}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">

          <span className="text-[11px] font-medium text-slate-500">
            شريك إعلاني
          </span>

          <h2 className="mt-1 text-lg font-black text-[#102a4a]">
            {broker.name}
          </h2>

          <p className="mt-1 text-xs leading-6 text-slate-600">
            تعرّف على منصات التداول والحسابات والتكاليف
            وشروط الكيان التنظيمي الذي يقدم الخدمة في بلدك.
          </p>

        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex">
          <Link
            href={brokerHref(broker)}
            className="rounded-lg border border-blue-200 bg-white px-4 py-2.5 text-center text-xs font-bold text-[#176ac8]"
          >
            التقييم الكامل
          </Link>

          {broker.slug && broker.real_account_url && (
            <Link
              href={realHref(broker)}
              rel="nofollow sponsored"
              className="rounded-lg bg-[#176ac8] px-4 py-2.5 text-center text-xs font-bold text-white"
            >
              فتح حساب
            </Link>
          )}
        </div>

      </div>

    </aside>
  );
}
