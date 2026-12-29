# Saved Donate page

The Donate page was taken off adlea.org on the attorney's advice until ADLEA
receives its IRS 501(c)(3) determination. Nothing was lost.

- `donate.html` here is the page exactly as it was live, with all four goals:
  Help Build the LEHZU Marketplace ($35,000), Sponsor 100 Founding Members
  ($12,000), Sponsor the Inaugural Luncheon ($15,000), and Become a Founding
  Match Partner ($25,000).
- The `archive/` folder is listed in `.vercelignore`, so Vercel does not
  publish it.
- The full site as it was with the Donate page is commit `99d931d` on `main`.

## What was removed with it

1. The orange **Donate** button in the top menu of every page:
   `<li class="nav-cta"><a href="donate.html" class="nav-btn nav-btn-donate">Donate</a></li>`
   (pages in `solutions/` use `../donate.html`), right after the Membership button.
2. The **Donate** link in the footer's Site list, after Membership:
   `<li><a href="donate.html">Donate</a></li>`
3. The third card on `join-the-movement.html` (class `join-card join-give`),
   and its description "Become a member, partner with ADLEA, or donate."
   The grid there was given the extra class `join-grid-2` for two cards.

The Donate styles (`.nav-btn-donate`, `.join-give`, the give-card rules) were
left in `css/styles.css`, so nothing needs to be re-added there.

## How to restore

Ask Claude: "Restore the Donate page." Or revert the commit that removed it
(its message starts with "Take the Donate page offline"). That puts back the
page, every menu, footer, and Join-page link, in one step. Before going live,
check the wording with the attorney and update any goal amounts that changed.
