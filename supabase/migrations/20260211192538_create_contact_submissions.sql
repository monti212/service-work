/*
  # Create contact submissions table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key, auto-generated)
      - `name` (text, nullable - name is optional for anonymity)
      - `message` (text, required - the visitor's message)
      - `is_bot` (boolean, default false - honeypot spam detection flag)
      - `created_at` (timestamptz, auto-set to current time)

  2. Security
    - Enable RLS on `contact_submissions` table
    - Add INSERT-only policy for anonymous users (visitors can submit without auth)
    - No SELECT/UPDATE/DELETE policies - submissions are write-only from client

  3. Notes
    - Minimal data collection per NA anonymity principles
    - Name field is intentionally optional
    - No email or phone stored to respect privacy
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text DEFAULT '',
  message text NOT NULL,
  is_bot boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a contact message"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (is_bot = false);
