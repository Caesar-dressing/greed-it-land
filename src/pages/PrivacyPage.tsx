import { SectionHeader } from '@/components/ui/SectionHeader'
import { ORGANIZER, PRIVACY_SECTIONS, PRIVACY_UPDATED_AT } from '@/data/privacy'

export function PrivacyPage() {
  return (
    <div>
      <SectionHeader index="06" enTitle="PRIVACY" zhTitle="隱私權與 Cookie" metaRight={`UPDATED ${PRIVACY_UPDATED_AT}`} tone="ink" />

      <div className="divide-y divide-ink border-b border-ink bg-paper">
        {PRIVACY_SECTIONS.map((section, index) => (
          <section key={section.id} className="px-4 py-5" aria-labelledby={`privacy-${section.id}`}>
            <h2 id={`privacy-${section.id}`} className="mb-3 flex items-baseline gap-2.5 text-lg font-black leading-snug">
              <span className="font-display text-base font-bold tabular-nums">{String(index + 1).padStart(2, '0')}</span>
              {section.title}
            </h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mb-2 text-[15px] leading-relaxed text-ink last:mb-0">
                {paragraph}
              </p>
            ))}
            {section.rows ? (
              <dl className="mt-2 divide-y divide-ink/25 border border-ink">
                {section.rows.map((row) => (
                  <div key={row.label} className="px-3 py-2.5">
                    <dt className="text-sm font-bold text-ink">{row.label}</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-ink-muted">{row.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </section>
        ))}
      </div>

      <section className="bg-ink px-4 py-5 text-paper">
        <p className="meta mb-2 text-paper-muted">CONTACT // 聯絡主辦單位</p>
        <p className="text-base font-bold">{ORGANIZER.name}</p>
        <ul className="mt-3 grid grid-cols-1 gap-2">
          <li>
            <a
              href={ORGANIZER.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-between border border-paper/40 px-3 text-sm font-bold hover:bg-paper hover:text-ink"
            >
              Instagram {ORGANIZER.instagram}
              <span className="meta">OPEN</span>
            </a>
          </li>
          <li>
            <a
              href={`mailto:${ORGANIZER.email}`}
              className="flex min-h-[44px] items-center justify-between border border-paper/40 px-3 text-sm font-bold hover:bg-paper hover:text-ink"
            >
              {ORGANIZER.email}
              <span className="meta">MAIL</span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  )
}
