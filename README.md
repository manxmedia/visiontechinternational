# Vision Tech International — Next.js

## Structure
- `app/` — Next.js App Router pages and server API routes
- `components/` — shared navigation, footer, contact form and page renderer
- `content/` — original page content, migrated into the Next.js routes
- `public/assets/` — images, CSS, JavaScript, fonts and company files
- `.env.example` — SMTP configuration template

## Run locally
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and enter SMTP credentials.
4. Run `npm run dev`.

## Contact form
Each valid submission sends two emails through the Next.js SMTP API:
- Customer acknowledgement to the email address entered.
- Full enquiry to `admin@visiontechinternational.co.za`.

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, and `MAIL_FROM`. `CONTACT_TO` defaults to `admin@visiontechinternational.co.za`. The sender mailbox must be permitted by the SMTP provider. The customer confirmation is sent from the configured sender. Email delivery requires valid SMTP credentials.

## Routes
`/`, `/about`, `/services`, `/projects`, `/contact`.

## Deployment
Deploy to Vercel or AWS Amplify and add the SMTP variables in the hosting environment. Never commit `.env.local`.
