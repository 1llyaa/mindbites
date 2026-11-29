# Manual to-dos

- [x] Remove search: theme editor → Header → untick **Show search**, and Content → Menus → Help → delete the **Search** item.
- [x] De-duplicate the footer: Content → Menus → Help → add **Shop** and **Our story** (result: Shop, Our story, Lab notes, FAQ, Contact), then theme editor → Footer → set the first **Menu** to the new **Legal** menu (see below) instead of Main menu.
- [x] Trim the navbar: Content → Menus → Main menu → delete **Our story** and **FAQ** (result: Home, Shop, Contact).

## Legal pages (required for a Czech e-shop)

Everything in English (the store's default language; translations come later). Create each with placeholder text for now, e.g. "Privacy policy will go here." Final texts come later from a lawyer or a vetted Czech e-shop template.

- [x] Settings → Policies (Shopify links these at checkout automatically):
  - [x] **Terms and conditions**: required for B2C sales (Civil Code 89/2012 Sb., Consumer Protection Act 634/1992 Sb.). Includes the 14-day withdrawal right and ADR via ČOI.
  - [x] **Privacy policy**: GDPR + Act 110/2019 Sb. Covers newsletter/Edge List emails, orders and analytics.
  - [x] **Shipping policy**: carriers, prices, delivery times, payment methods.
  - [x] **Refund policy**: 14-day withdrawal, how to return, refund timing.
  - [x] **Contact information**: company name, IČO, DIČ, registered address, commercial register entry, email, phone.
- [x] Content → Pages (no built-in policy exists for these):
  - [x] **Complaints procedure**: required; 24-month warranty for consumers, 30-day handling deadline.
  - [x] **Withdrawal form**: model form from the Civil Code annex (can be a download or a page).
  - [x] **Cookies policy**: Act 127/2005 Sb.; Shopify's cookie banner is already on, this page explains it.
- [x] Content → Menus → create a **Legal** menu with all of the above (policies are pickable as links), and assign it to the footer's first **Menu**.
