import type { ReactNode } from "react";

import { Icon, type IconName } from "@/components/shared/icon";
import { TranslatedText } from "@/components/shared/translated-text";
import { CONTACT } from "@/lib/site";

interface ContactRow {
  icon: IconName;
  content: ReactNode;
}

export function ContactDetails() {
  const rows: ReadonlyArray<ContactRow> = [
    {
      icon: "user",
      content: (
        <>
          <strong className="text-ink-900">{CONTACT.name}</strong>
          <br />
          <span className="text-ink-500">
            <TranslatedText k="card.role" />
          </span>
        </>
      ),
    },
    {
      icon: "phone",
      content: (
        <>
          <a
            href={CONTACT.phoneHref}
            className="font-semibold text-brand-800 no-underline hover:underline"
          >
            {CONTACT.phoneDisplay}
          </a>
          <br />
          <span className="text-ink-500">
            <TranslatedText k="card.whatsapp" />
          </span>
        </>
      ),
    },
    {
      icon: "mail",
      content: (
        <a
          href={CONTACT.emailHref}
          className="font-semibold text-brand-800 no-underline hover:underline"
        >
          {CONTACT.email}
        </a>
      ),
    },
    {
      icon: "globe",
      content: CONTACT.website,
    },
    {
      icon: "pin",
      content: (
        <span>
          <TranslatedText k="card.locations" />
        </span>
      ),
    },
    {
      icon: "badge",
      content: CONTACT.kvk,
    },
  ];

  return (
    <aside aria-labelledby="contact-details-heading" className="h-full">
      <div className="rounded-[28px] border border-line-soft bg-white p-[clamp(24px,3.4vw,40px)] shadow-brand-md">
        <h2 id="contact-details-heading" className="mb-[18px] text-[1.45rem]">
          <TranslatedText k="card.contact.h2" />
        </h2>
        <ul className="list-none">
          {rows.map((row) => (
            <li
              key={row.icon}
              className="flex items-start gap-3.5 border-b border-line-soft py-[15px] text-[15px] leading-[1.55] text-ink-700 last:border-b-0"
            >
              <span className="flex size-[38px] flex-none items-center justify-center rounded-[11px] border border-brand-600/12 bg-[linear-gradient(135deg,#ecfdf5,#d1fae5)] text-brand-700">
                <Icon name={row.icon} className="size-[18px]" />
              </span>
              <div>{row.content}</div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
