# Saved Operations Guide posting

The Operations Guide role was filled by Gayane Yaghszian, so the posting was
taken off adlea.org. Nothing was lost.

- `operations-guide.html` here is the full posting page, with its application
  form, exactly as it was live. The `archive/` folder is listed in
  `.vercelignore`, so Vercel does not publish it.

## What was removed with it

1. The posting page itself, `operations-guide.html`, at the site root.
2. Its card, the third one on `open-roles.html`. The grid there was given the
   extra class `open-roles-grid-2` for two cards. The card was:

```html
        <div class="stat-card open-role">
          <span class="eyebrow">Lead Guide &middot; Los Angeles</span>
          <h3>Operations Guide</h3>
          <p>Build and steward the internal foundation that lets ADLEA run with clarity, warmth, and reliability. Establish and run ADLEA&rsquo;s Los Angeles office, welcome and onboard members, lead people operations for the team, and carry the logistics of workshops, the Professional Exchange, and the ADLEA Confluence.</p>
          <div class="open-role-actions">
            <a href="operations-guide.html" class="btn btn-gold">Apply</a>
            <a href="operations-guide.html" class="open-role-more">Read the full role &#8594;</a>
          </div>
        </div>
```

## How to restore

Ask Claude: "Restore the Operations Guide posting." Or revert the commit that
removed it (its message starts with "Take down the Operations Guide posting").
Moving the page back to the site root and putting the card back on Open Roles
(removing `open-roles-grid-2` if there are three cards again) does it by hand.
