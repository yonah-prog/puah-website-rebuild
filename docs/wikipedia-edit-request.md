# Wikipedia and Wikidata: suggested fixes for PUAH

Article: https://en.wikipedia.org/wiki/Puah_Institute · Wikidata item: https://www.wikidata.org/wiki/Q787997
Checked 2026-12-16.

## Why it matters, and how much

The article gets about 2 visits a day, so it sends almost no traffic. Its value is indirect: Google's
knowledge panel and AI assistants (ChatGPT, Gemini, Perplexity, Claude) take basic facts about an
organization from Wikipedia and Wikidata. Right now those sources disagree with PUAH's own site, so
it's worth a small, careful fix, but not a rewrite.

What's wrong today:

1. **Founding year.** Wikipedia and Wikidata say **1990**, founded at Rabbi Mordechai Eliyahu's
   request (source: a 2008 Giving Wisely sheet). puahfertility.org says **"since 1980"**. AI answers
   will repeat whichever they trust more, or both. **PUAH needs to decide which is right** (e.g. 1980 =
   Rabbi Burstein's first work, 1990 = formal founding) and say it the same way everywhere, including
   the site.
2. **Website.** Both list `puahonline.org`. It redirects to puahfertility.org, but the official URL
   should be the one PUAH uses.
3. **Dead link.** JewishFertility.org (listed twice) no longer exists (returns 404).
4. **Missing:** the US operation (American Friends of PUAH), the Medical Advisory Council, the
   PUAH Digital Resource Library. Most sections are tagged "citation needed" from 2021.

## Wikipedia's rules (important)

Anyone who works for, or is paid by, PUAH has a conflict of interest. Wikipedia requires them to:

- **Disclose it** on their user page (paid editors must name the employer/client), and
- **Not edit the article directly.** Instead, post an edit request on the article's Talk page and let
  an independent editor make the change. https://en.wikipedia.org/wiki/Wikipedia:Conflict_of_interest

New facts need **independent published sources** (newspapers, journals, books), not PUAH's own site
or press releases. PUAH's site is acceptable only for plain facts like its website address.

Wikidata is more relaxed: a disclosed affiliate can correct the official website (P856) directly.

## 1. Wikidata (5 minutes, do directly)

On https://www.wikidata.org/wiki/Q787997, signed in:
- **official website (P856):** add `https://www.puahfertility.org/`, set it to preferred rank, and mark
  `http://www.puahonline.org/` as deprecated (reason: "redirect") rather than deleting it.
- **inception (P571):** change only once PUAH has settled the founding year and there's a source.

## 2. Wikipedia edit request (paste on Talk:Puah_Institute)

Go to https://en.wikipedia.org/wiki/Talk:Puah_Institute, click "Add topic", and paste the following.
Fill in the bracketed parts first.

```
== Edit request: update website and remove dead link ==
{{Edit COI}}
I work for [PUAH / an agency working for PUAH], so I'm requesting these changes rather than making them
myself (disclosed on my user page).

1. In the infobox, change <code>website = {{url|puahonline.org}}</code> to
   <code>website = {{URL|https://www.puahfertility.org/}}</code>. The old domain now redirects there
   (source: the organization's own site, which is acceptable for its URL).

2. Under "External links", replace the line listing puahonline.org, pouah.org.il and puah.org.il
   with the current sites: [https://www.puahfertility.org/ English], [https://www.puah.org.il/ Hebrew].
   Remove the [http://www.JewishFertility.org/ Jewish Fertility.org] link: the site no longer exists.
   pouah.org.il (French) also no longer resolves.

3. [Only if PUAH has an independent source:] The founding year is given as 1990. [Explain the 1980 vs
   1990 history and cite an independent source, e.g. a newspaper profile.]

Thank you. ~~~~
```

Checked 2026-12-16: `puah.org.il` loads; `pouah.org.il` doesn't resolve and JewishFertility.org returns 404.

## 3. Later, if PUAH wants to strengthen the article

Collect 3-5 independent articles about PUAH (Jewish Press, Mishpacha, Hamodia, JTA, Times of Israel,
Jerusalem Post, medical journals) and propose, in a second edit request, short sourced additions on
the US lab supervision program and the Medical Advisory Council. Without such sources, don't propose
new content: it will be rejected or removed.
