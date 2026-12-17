import { NAV_LINKS, COMPANY, CONTACT } from '@/config';

export default function Footer() {
  const year = new Date().getFullYear();

  const emailSet = !/EMAIL_ADDRESS/i.test(CONTACT.EMAIL_ADDRESS);
  const telegramSet = !/TELEGRAM_USERNAME/i.test(CONTACT.TELEGRAM_USERNAME);
  const phoneSet = !/PHONE_NUMBER/i.test(CONTACT.PHONE_NUMBER);

  return (
    <footer className="border-t border-neutral-800 bg-neutral-900 text-neutral-400">
      <div className="container-site grid gap-12 py-16 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-sm font-bold text-neutral-900"
            >
              D
            </span>
            <span className="text-lg font-bold tracking-[0.18em] text-white">{COMPANY.name}</span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            {COMPANY.description} Replacing fragmented workflows with organized, reliable
            systems.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Navigate
          </p>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Contact
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              {emailSet ? (
                <a href={`mailto:${CONTACT.EMAIL_ADDRESS}`} className="transition-colors hover:text-white">
                  {CONTACT.EMAIL_ADDRESS}
                </a>
              ) : (
                'EMAIL_ADDRESS'
              )}
            </li>
            <li>
              {telegramSet ? (
                <a
                  href={`https://t.me/${CONTACT.TELEGRAM_USERNAME}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  @{CONTACT.TELEGRAM_USERNAME}
                </a>
              ) : (
                'TELEGRAM_USERNAME'
              )}
            </li>
            <li>
              {phoneSet ? (
                <a href={`tel:${CONTACT.PHONE_NUMBER_TEL}`} className="transition-colors hover:text-white">
                  {CONTACT.PHONE_NUMBER}
                </a>
              ) : (
                'PHONE_NUMBER'
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="container-site flex flex-col items-start justify-between gap-2 py-6 text-xs sm:flex-row sm:items-center">
          <p>© {year} {COMPANY.name}. All rights reserved.</p>
          <p>Healthcare Technology</p>
        </div>
      </div>
    </footer>
  );
}
