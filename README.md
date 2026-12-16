# NOIR

NOIR is a bilingual public information website about adult companionship, opportunity advertisements and contact verification in India. It uses Next.js App Router and local editorial images.

Run `npm ci` followed by `npm run dev`. Use `npm run build` and `npm start` for the production build. Checks are available through `npm run lint`, `npm run typecheck` and `npm run check:contrast`.

English lives at the root. Hinglish lives under `/hinglish`. The India guides cover job listings, job numbers, and service terminology. Fictional review samples are visible only in local development.

Set `SITE_URL` to the canonical production origin. Set `SITE_INDEXABLE=true` after publication approval. Optional verified operator details use `NOIR_OPERATOR` and `NOIR_SUPPORT_EMAIL`. To enable WhatsApp chat, set `NOIR_WHATSAPP_NUMBER` to the business-owned international number using digits only, including the country code. The initial placeholder `00000000` displays an inactive contact panel. Rebuild after changing deployment settings.

The public release has no application intake or admin backend.
