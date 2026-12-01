# Optional account connections

The website works without these services. Complete these steps only from accounts owned by Dhudi Omkar.

## Custom domain

Purchase the selected domain, add it in the repository **Pages** settings, configure the DNS records supplied by GitHub and enable HTTPS. Replace canonical URLs only after HTTPS is active.

## Google Search Console

Add `https://dhudiomkar.github.io/` as a URL-prefix property, verify ownership and submit `https://dhudiomkar.github.io/sitemap.xml`.

## Privacy-friendly analytics

Enable free Cloudflare Web Analytics and place its token in a `cf-beacon-token` meta tag. `analytics.js` remains inactive until that token exists and does not set cookies.

## Direct contact form

Create a Formspree endpoint, then add it as `data-form-endpoint` on the form in `contact.html`. The email-client fallback remains available if the endpoint fails.

## Recommendations

Use `recommendation-request-template.md` to request permission. Publish only wording approved by the writer, with their name, role and relationship.
