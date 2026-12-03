# Veloplangen static site

The site is in `docs/`. It contains five HTML pages, the original visual assets and styles, and 13 fact sheets available individually and in a ZIP. The street-profile editor and recommendation calculation run in the browser. The original Adobe Fonts stylesheet remains external to preserve typography.

## Preview and publish

From the repository folder, run `python -m http.server 8000 --directory docs` and open [the local preview](http://localhost:8000/).

Push this folder structure to GitHub. Under **Settings → Pages**, choose **Deploy from a branch**, select your publishing branch, and choose **/docs**. The included `.nojekyll` file enables direct static serving. Internal URLs are relative, so the same files work on a GitHub Pages project subpath or a custom domain. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Enable **Enforce HTTPS** in Pages settings. For a custom domain, verify it in the repository owner's Pages settings and use explicit DNS records. [GitHub Pages HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) · [Custom domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)

## Browser security

The five HTML pages contain a Content Security Policy that allows local scripts and styles and the Adobe Fonts resources used by the site. It blocks inline scripts, form navigation, plugins, and frames loaded by the pages. Frame embedding protection for the pages themselves requires a response header. If you add a CDN or proxy that controls response headers, set `Content-Security-Policy` with `frame-ancestors 'none'` and add `X-Content-Type-Options: nosniff`. Keep the header policy consistent with the HTML policy. [Content Security Policy specification](https://www.w3.org/TR/CSP3/#meta-element)

The simulator uses locally pinned jQuery slim 4.1.0 and GSAP 3.15.1 with CustomEase and CustomWiggle. Check upstream releases when maintaining the site. The ZIP contains the same 13 PDFs as the individual downloads, with packaging metadata removed. The published files contain no PHP application code.

## Simulator rules

The original browser code called PHP to select fact sheets. The static edition uses a browser implementation based on the published fact sheets and comparisons with live results. The local recommendations are preliminary and can differ from the original, particularly for combinations of reconfigurable roadside space. For exact parity, port the original PHP recommendation rules and their data into `docs/js/simulation-rules.js`, then compare representative and boundary cases against the original. The contact and file-upload PHP code is unnecessary for that port.

## Contact delivery

The public contact links open an email draft to `contact@mmtp.etat.lu` with the subject **Veloplangen**. The address is also displayed in the footer for copying into webmail. Visitors can attach files in their email app. [Source for the contact address](https://veloplangen.lu/mentions-legales/)

### Restore the contact form

The form markup is commented out in each of the five HTML pages. To restore it, remove the surrounding comment, then set the links with `id="triggerContactForm"` or `class="triggercontact"` to `href="#"` and add `aria-haspopup="dialog"`. In the footer, remove the `email-contact` class and the displayed email address if the link should open only the form. The original form scripts and styling are still available.

Keep the site on GitHub Pages and run a single contact endpoint on infrastructure approved by the site owner, for example a Cloudflare Worker on a dedicated contact subdomain. Use the organization's approved email delivery service and a fixed destination mailbox. Set a verified sender as `From` and use the validated visitor address as `Reply-To`. Store delivery credentials and any anti-spam secret only in the endpoint environment. [Cloudflare Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/)

Set `window.veloplangenContactEndpoint` in `docs/js/contact-config.js` to the **public HTTPS endpoint**. For a cross-origin endpoint, add only that origin to `connect-src` in all five HTML pages, and configure the endpoint's CORS allowlist for the deployed site origin. Use no cookies or redirects for the submission. The form sends one multipart POST with these fields.

| Field | Value |
| --- | --- |
| `contactName` | Name |
| `contactEmail` | Email address |
| `contactMessage` | Message |
| `contactAccept` | Consent, sent as `1` |
| `attachment` | Optional JPG, GIF, PNG, or PDF up to 10 MiB |

Before enabling delivery, implement these controls in the endpoint:

1. Accept only the expected POST content type and fields. Cap the request size before processing it and validate field lengths, email format, consent, and duplicate fields. Return a successful HTTP status with `{"success":true}` only after accepting the message for delivery. An optional plain-text `message` replaces the default French confirmation.
2. Rate-limit the submission route and verify anti-spam tokens on the server. CORS controls browser access, and rate limiting and token verification protect the endpoint from direct submissions. For Turnstile, verify the expected hostname and action, then explicitly allow its script and frame origin in the browser policy. [Turnstile verification](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [Turnstile browser policy](https://developers.cloudflare.com/turnstile/reference/content-security-policy/) · [Workers rate limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)
3. If attachments are required, allow only a single file of 10 MiB or less. Verify extension, content type, and file signature on the server and scan the file before release. Store it privately and send staff an authenticated link. Apply a short retention period and keep message bodies and attachments out of logs. [OWASP file upload guidance](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)

If the provider uses different field names or a different response format, update the adapter in `docs/js/site.js`. For a test rollout, use a test recipient and verify valid messages, attachment rejection, rate limiting, service errors, and what gets recorded in logs.

The original legal and privacy pages are included as a snapshot. The static edition saves privacy preferences locally and contains no analytics tracker. Update the published notices for the chosen host and contact provider.
