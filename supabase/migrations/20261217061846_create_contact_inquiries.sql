/*
# Create contact_inquiries table for the DENTORA website contact form

1. New Tables
- `contact_inquiries`: stores messages submitted through the public contact form.
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) — name submitted by the visitor
  - `email` (text, not null) — reply-to email address submitted by the visitor
  - `institution` (text, not null) — hospital or clinic name submitted by the visitor
  - `message` (text, not null) — the visitor's message
  - `created_at` (timestamptz, defaults to now)

2. Security
- RLS enabled on `contact_inquiries`.
- The site has no sign-in, so policies target `anon` and `authenticated`.
- Anonymous visitors may INSERT inquiries only. There is intentionally no SELECT,
  UPDATE, or DELETE policy: submitted inquiries must not be readable, editable,
  or deletable through the public Data API. Only staff with direct database
  access can read them.
- Grants: INSERT (on the four content columns and id) and SELECT (needed because
  the client insert returns the created row) to `anon` and `authenticated`.
  No other privileges are granted.
*/

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  institution text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (id, full_name, email, institution, message) ON contact_inquiries TO anon, authenticated;
GRANT SELECT ON contact_inquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Visitors can submit inquiries" ON contact_inquiries;
CREATE POLICY "Visitors can submit inquiries"
ON contact_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);