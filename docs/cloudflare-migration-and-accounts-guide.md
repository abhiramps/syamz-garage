# SyamZ Garage® — Cloudflare Migration & Accounts Setup Guide

**Target Google Account:** `syamzgarageuae@gmail.com`  
**Domain:** `syamzgarage.com` (Canonical: `https://www.syamzgarage.com/`)  
**Cloudflare Worker:** `syamz-garage` (configured in `wrangler.jsonc`)

---

## Key Questions Answered First

### 1. The client hasn't added a credit card to Cloudflare yet — will this cause a problem?
- **For deploying the Worker:** **No problem.** Cloudflare Workers Free plan does not require a credit card. You can create the client's Cloudflare account, deploy the `syamz-garage` Worker, and test the site on its free `*.workers.dev` preview URL right away.
- **For moving the domain (`syamzgarage.com`):** **Yes, it will block the transfer.** Because `syamzgarage.com` is registered with **Cloudflare Registrar**, Cloudflare requires a valid payment method (credit card or PayPal) on the client's account **before** it lets you move the domain registration there (so future yearly renewals can be billed to the client).
  - Moving the domain between Cloudflare accounts itself is **free** — the card is not charged immediately unless a renewal is due.
  - **What to do:** Complete Phase 1 (deploy and test the Worker) first, then ask the client to add a credit card or PayPal under **Manage Account → Billing → Payment** before starting Phase 3 (domain move).

### 2. Best order: Domain first or Worker first? Will the site still work if we move only the domain?
- **Always deploy the Worker FIRST, then move the domain.**
- **If you move only the domain while the Worker stays in your old account, the website will stop working (go down).**
  - **Why?** A Cloudflare Worker can only serve a custom domain (`www.syamzgarage.com`) if **both the domain and the Worker are inside the same Cloudflare account**.
  - The moment `syamzgarage.com` moves to the client's account, your old account loses control of its DNS and Worker routes. Deploying the Worker in the client's account first keeps downtime to roughly 1–2 minutes while you attach the custom domain.

---

## Part 1: Step-by-Step Cloudflare Migration Guide

Follow these 5 phases in order:

### Phase 1: Create the Client's Account & Deploy the Worker First
*(Your live website is untouched during this phase.)*

- [ ] Open an **Incognito / Private browser window** (so it does not conflict with your personal Cloudflare login).
- [ ] Go to [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) and create the account using **`syamzgarageuae@gmail.com`**.
- [ ] Deploy the `syamz-garage` Worker to this new account using **either** option below:
  - **Option A — Auto-Deploy from GitHub (Recommended):**
    1. In the left menu, go to **Compute (Workers) → Workers & Pages**.
    2. Click **Create → Import a repository**, connect GitHub, and select the `syamz-garage` repository.
    3. Configure build settings:
       - **Project name:** `syamz-garage`
       - **Build command:** `npm run build`
       - **Deploy command:** `npx wrangler deploy`
    4. Add **Build Environment Variables** (from `.env.example`):
       - `VITE_ENABLE_SHUTTER_PRELOADER` = `false`
       - `VITE_GA4_MEASUREMENT_ID` = *(leave blank for now, or enter `G-XXXXXXXXXX` once GA4 is created)*
    5. Click **Save and Deploy**.
  - **Option B — Manual Deploy from Terminal:**
    ```bash
    npx wrangler logout
    npx wrangler login    # Sign in with syamzgarageuae@gmail.com in the browser
    npm run build
    npx wrangler deploy
    ```
- [ ] Open the **`*.workers.dev`** preview URL shown on the Worker page and verify the SyamZ Garage website loads properly.

---

### Phase 2: Prepare Both Accounts for the Domain Move

**In the Client's Cloudflare Account (Incognito window):**
- [ ] **Add payment method:** Have the client add a credit card or PayPal under **Manage Account → Billing → Payment**.
- [ ] **Add the domain as a website:**
  1. Click **Add a domain** (top right), enter `syamzgarage.com`, and select the **Free** plan.
  2. Click **Continue** through the DNS screen (the domain will show *Pending* — this is expected).
- [ ] **Copy the Client's Account ID:** Copy the long ID from the dashboard URL (`https://dash.cloudflare.com/<ACCOUNT_ID>/...`) — you will paste it in Phase 3.

**In YOUR Personal (Old) Cloudflare Account (Normal browser window):**
- [ ] **Export DNS records (backup):** Go to `syamzgarage.com` → **DNS → Records → Import and Export → Export**.
- [ ] **Disable DNSSEC (if enabled):** Go to **DNS → Settings** → click **Disable DNSSEC**. *(Cloudflare requires DNSSEC to be off before moving a domain.)*
- [ ] **Verify Registrar eligibility** under **Domain Registration → Manage Domains → `syamzgarage.com`**:
  - Domain has been on Cloudflare Registrar for **more than 10 days**.
  - Registrant email address is verified and there is no pending transfer/dispute lock.

---

### Phase 3: Move `syamzgarage.com` to the Client's Account

- [ ] In **YOUR (old) Cloudflare account**:
  1. Go to **Domain Registration → Manage Domains**.
  2. Click **Manage** next to `syamzgarage.com`.
  3. Open the **Configuration** tab.
  4. Start the **Move domain to another Cloudflare account** flow, paste the **Client's Account ID**, and confirm.
- [ ] In the **Client's Cloudflare account** (and check `syamzgarageuae@gmail.com` if an approval email is sent):
  - Approve/accept the incoming domain move.
- [ ] Wait a few minutes until `syamzgarage.com` shows **Active** in the client's Cloudflare account.
  - *(Note: Moving a Cloudflare Registrar domain places a 30-day transfer lock on the domain and transfers future billing/renewal to the client's account. DNS records, SSL settings, and rules do not carry over automatically.)*
- [ ] If your DNS backup from Phase 2 contained any non-website records (e.g., Google verification TXT or email MX records), import them now under **DNS → Records → Import**.

---

### Phase 4: Connect `www.syamzgarage.com` to the New Worker
*(Do this immediately after the domain turns Active so downtime is only 1–2 minutes.)*

- [ ] In the **Client's Cloudflare account**, go to **Compute (Workers) → Workers & Pages → `syamz-garage`**.
- [ ] Click **Settings → Domains & Routes → + Add → Custom Domain**.
- [ ] Enter **`www.syamzgarage.com`** and click **Add domain**. *(Cloudflare automatically creates the DNS record and SSL certificate.)*
- [ ] Configure apex **`syamzgarage.com`** (without `www`):
  - **Option A — 301 Redirect to `www` (Best for SEO):**
    1. Go to `syamzgarage.com` → **DNS → Records → Add record**:
       - **Type:** `AAAA` | **Name:** `@` | **IPv6 address:** `100::` | **Proxy status:** Proxied (orange cloud) → **Save**.
    2. Go to **Rules → Redirect Rules → Create rule**:
       - **Rule name:** `Redirect apex to www`
       - **When incoming requests match:** Custom filter expression → `Hostname` `equals` `syamzgarage.com`
       - **Then:** Dynamic URL redirect → Expression: `concat("https://www.syamzgarage.com", http.request.uri.path)` → **Status code:** `301` → **Preserve query string:** Checked → **Deploy**.
  - **Option B — Simpler (Serve on both):**
    - Go back to the Worker → **Settings → Domains & Routes → + Add → Custom Domain** and add `syamzgarage.com` as well.
- [ ] Set **SSL/TLS → Overview** to **Full (strict)** and enable **Always Use HTTPS** under **SSL/TLS → Edge Certificates**.
- [ ] Open `https://www.syamzgarage.com` and `https://syamzgarage.com` in your browser and confirm both load cleanly over HTTPS.

---

### Phase 5: Clean Up Old Account & Set Up Team Access

- [ ] Once `https://www.syamzgarage.com` is confirmed working from the client's account, log into **YOUR (old) Cloudflare account** and delete the old `syamz-garage` Worker (and remove the old inactive `syamzgarage.com` zone if it still appears).
- [ ] In the **Client's Cloudflare account**, go to **Manage Account → Members → Invite**, enter your personal email, and grant **Administrator** access so you can maintain the site without needing the client's password or 2FA codes.

---

## Part 2: Other Accounts to Create Using `syamzgarageuae@gmail.com`

### Essential (Set Up Now)
1. **Google Search Console** — [search.google.com/search-console](https://search.google.com/search-console)
   - [ ] Add `syamzgarage.com` as a **Domain property** (Cloudflare supports automatic DNS TXT verification).
   - [ ] Submit `https://www.syamzgarage.com/sitemap.xml` so Google indexes all English and Arabic pages.
2. **Google Analytics 4 (GA4)** — [analytics.google.com](https://analytics.google.com)
   - [ ] Create a GA4 property and Web Data Stream for `https://www.syamzgarage.com`.
   - [ ] Copy the Measurement ID (`G-XXXXXXXXXX`) and add it to `VITE_GA4_MEASUREMENT_ID` in Cloudflare Workers build environment variables, then redeploy.
3. **Google Business Profile (Google Maps)** — [business.google.com](https://business.google.com)
   - [ ] Claim or create the listing for **SyamZ Garage®** in Industrial Area 11, Sharjah (Opp. Industrial Area Police Station).
   - [ ] Add website `https://www.syamzgarage.com/`, phone `+971 55 541 6655`, daily hours `8:00 AM – 9:00 PM`, and genuine workshop photos.
   - [ ] Copy the official Google Maps & Google Review link for the website.

### Recommended / Optional
4. **Cloudflare Email Routing** *(Free, built into Cloudflare)*
   - [ ] Set up branded forwarding aliases such as `info@syamzgarage.com` or `bookings@syamzgarage.com` forwarding to `syamzgarageuae@gmail.com`. *(If the client later wants to send emails from `@syamzgarage.com`, upgrade to Google Workspace or Zoho Mail.)*
5. **Bing Webmaster Tools** — [bing.com/webmasters](https://bing.com/webmasters)
   - [ ] Sign in with `syamzgarageuae@gmail.com` and use the 1-click **Import from Google Search Console** option.
6. **GitHub Account** *(Optional — only if the client wants direct source code ownership)*
   - [ ] Create a client GitHub account/organization with `syamzgarageuae@gmail.com` if transferring the repository from `abhiramps/syamz-garage`.
7. **Social Media & WhatsApp Business** *(Only if not already set up)*
   - [ ] **WhatsApp Business** on `+971 55 541 6655` (business profile, hours, catalog).
   - [ ] **Instagram / Facebook (Meta Business Suite) / TikTok** under `syamzgarageuae@gmail.com` so the business retains permanent ownership of its accounts.

> **Handoff & Security Best Practice:** Create every service above with `syamzgarageuae@gmail.com` as **Owner**, enable 2FA on both Google and Cloudflare after handoff, and invite your own email as a **Manager / Editor / Administrator** on each platform for ongoing maintenance.
