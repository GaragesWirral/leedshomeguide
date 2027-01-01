# Home news: how to add and update stories

Stories live in `src/content/news/<slug>.md`. The hub is `/news/`, each story is `/news/<slug>/`, and the 3 newest show on the homepage. The sitemap uses each story's `dateISO` as its lastmod.

## Front matter
`title` (60 chars max), `h1`, `description` (140 to 155 chars), `topic` (Energy and EPC, Grants, Renting, Planning, Leeds council, Bins and waste, Building safety), `date` ("16 November 2026"), `dateISO`, `summary` (one or two sentences), `related` (trade listing key), `guides` (guide slugs), `sources` [{name, url, read}].

## Before you commit
Run `git fetch --depth=1000 origin main` if the clone is shallow, then `npm run lastmod`, so the sitemap gives each story its real date.

## Rules
- Every fact comes from an official source read on the day: GOV.UK, the Housing Hub, Ofgem, Planning Portal, Leeds City Council (news.leeds.gov.uk, leeds.gov.uk). Trade press is for finding stories, not for facts.
- Put the source date in the source name where it has one, and the date we read it in `read`.
- Rewrite in our own words. No copied paragraphs.
- UK English, no dashes. Link to the trade pages and cost guides that help with the story.
- Leeds first: say what the change means for a Leeds homeowner or landlord.
- If a story goes out of date (a deadline passes, a grant ends), add a short update line at the top with the date rather than deleting it.

## Where to look each month
- GOV.UK news for MHCLG (housing, planning, renting) and DESNZ (EPC, grants, energy)
- GOV.UK Housing Hub (Renters' Rights Act phases)
- Boiler Upgrade Scheme, Warm Homes Plan and Warm Homes Loan pages
- Planning Portal news (fees, permitted development)
- news.leeds.gov.uk (housing, bins, roads, planning, licensing, council tax) and Leeds executive board agendas
- Ofgem price cap announcements
- Building Safety Regulator and Gas Safe news

## Story ideas already spotted (not yet written)
- Leeds affordable housing strategy 2026 to 2036 (approved 11 March 2026, so only worth a story if there is a new milestone)
- Leeds 2027/28 budget: public consultation dates (not published on pages read 1 January 2027) and the final council tax decision at full council (February 2027). Update leeds-council-tax-2027-28-proposals when decided
- Renters' Rights Act: landlord ombudsman now due in 2028 (Housing Hub, read 1 January 2027); Awaab's Law and Decent Homes Standard for private renters have no date yet (Awaab's Law private rented consultation closed 18 December 2026, watch for the response)
- Household Energy Payment: Leeds discretionary fund rules (councils publish by mid February 2027)
- Ofgem price cap for April to June 2027 (announced by 23 February 2027)
- Ofgem Debt Relief Scheme: revised design consultation published December 2026 (up to £500 million of old energy debt)
- Gas standing charges to be removed from 2027 (government has asked Ofgem)
- Brown bin restart date for spring 2027
- Calverley River Bridge repairs (A6120 Horsforth to Rodley, footway works December and January, into 2028)
- A64 bus improvement works starting (Leeds news 18 December 2026)
- Rent increase challenges moving from the tribunal to the Valuation Office (no date yet)
- HMO permitted development rights: government to consult in 2027 on removing the right to turn a family home into a small HMO without planning permission (Hope for Britain plan, 17 December 2026). Leeds angle: Article 4 areas already exist
- Your First Home: applications open February 2027; update the story with the opening date and full eligibility rules
- Reformed EPCs: legislation expected first half of 2027; update new-epc-ratings-confirmed-2027 when laid
- Leeds Local Plan drop ins in Allerton Bywater, Beeston, Pudsey, Rothwell and Scholes (dates to be announced)
- Leeds flood resilience and flood alerts (council reminder 10 December 2026), worth a story if there is a flood event or new scheme
- Commonhold and Leasehold Reform Bill (introduced 19 November 2026)
