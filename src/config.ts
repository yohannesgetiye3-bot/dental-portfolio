/**
 * Central site configuration.
 *
 * The contact placeholders below are the ONLY things that need updating once
 * real contact details exist. Every place in the site that shows or links to
 * contact information reads from this file.
 */
export const CONTACT = {
  /**
   * EMAIL_ADDRESS — e.g. "hello@dentora.health"
   * Shown in the contact section and footer; the card links to a mail client.
   */
  EMAIL_ADDRESS: "EMAIL_ADDRESS",

  /**
   * TELEGRAM_USERNAME — e.g. "dentora_official" (without the leading @)
   * The card links to https://t.me/<username>.
   */
  TELEGRAM_USERNAME: "TELEGRAM_USERNAME",

  /**
   * PHONE_NUMBER — e.g. "+1 555 000 0000"
   * Enter digits only in PHONE_NUMBER_TEL (no spaces, starts with +); it is
   * used for the clickable tel: link.
   */
  PHONE_NUMBER: "PHONE_NUMBER",
  PHONE_NUMBER_TEL: "+0000000000",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Solutions", href: "#solutions" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const COMPANY = {
  name: "DENTORA",
  tagline: "Better Systems. Better Healthcare.",
  description:
    "Dentora is a healthcare technology company building practical digital solutions for hospitals and dental clinics.",
} as const;
