import { CONTACT } from '@/config';

type ContactCardProps = {
  title: string;
  display: string;
  href: string;
  icon: React.ReactNode;
  enabled: boolean;
};

function ContactCard({ title, display, href, icon, enabled }: ContactCardProps) {
  const content = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 transition-colors duration-300 group-hover:bg-neutral-900 group-hover:text-white">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
          {title}
        </p>
        <p className="mt-1 break-all text-[15px] font-semibold text-neutral-900">{display}</p>
      </div>
    </>
  );

  const base =
    'card group flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-20px_rgba(17,17,17,0.25)]';

  if (!enabled) {
    return <div className={`${base} cursor-not-allowed opacity-60`}>{content}</div>;
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={base}>
      {content}
    </a>
  );
}

export default function ContactCards() {
  const emailSet = !/EMAIL_ADDRESS/i.test(CONTACT.EMAIL_ADDRESS);
  const telegramSet = !/TELEGRAM_USERNAME/i.test(CONTACT.TELEGRAM_USERNAME);
  const phoneSet = !/PHONE_NUMBER/i.test(CONTACT.PHONE_NUMBER);

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <ContactCard
        title="Email"
        display={emailSet ? CONTACT.EMAIL_ADDRESS : 'EMAIL_ADDRESS'}
        href={`mailto:${CONTACT.EMAIL_ADDRESS}`}
        icon={<MailIcon />}
        enabled={emailSet}
      />
      <ContactCard
        title="Telegram"
        display={telegramSet ? `@${CONTACT.TELEGRAM_USERNAME}` : 'TELEGRAM_USERNAME'}
        href={`https://t.me/${CONTACT.TELEGRAM_USERNAME}`}
        icon={<TelegramIcon />}
        enabled={telegramSet}
      />
      <ContactCard
        title="Phone"
        display={phoneSet ? CONTACT.PHONE_NUMBER : 'PHONE_NUMBER'}
        href={`tel:${CONTACT.PHONE_NUMBER_TEL}`}
        icon={<PhoneIcon />}
        enabled={phoneSet}
      />
    </div>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M21.9 4.6 18.9 19c-.2 1-.8 1.2-1.7.8l-4.6-3.4-2.2 2.1c-.2.3-.5.5-.9.5l.3-4.7L18.2 6c.4-.3-.1-.5-.6-.2L7.3 12.4l-4.5-1.4c-1-.3-1-1 .2-1.5l17.6-6.8c.8-.3 1.6.2 1.3 1.9z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
