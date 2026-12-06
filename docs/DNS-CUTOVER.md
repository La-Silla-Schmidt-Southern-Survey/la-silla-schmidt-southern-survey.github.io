# DNS cut-over for ls4.org (Cloudflare)

Done by the account owner, not Claude Code. Verify record values against GitHub's current docs at cut-over time.

Domains bought through Cloudflare Registrar must use Cloudflare's DNS, so the switch happens in the Cloudflare dashboard (*ls4.org → DNS → Records*). Claude Code cannot do this; it writes the steps into `docs/DNS-CUTOVER.md` for the account owner, using these instructions:

1. **Before changing anything:** export or screenshot the current DNS records (they point at Northwestern's WordPress hosting today). Keep any `MX`/`TXT` records for email or verification untouched.
2. **Verify the domain on GitHub first** (stops anyone else claiming it): GitHub organisation *Settings → Pages → Add a domain* gives a `TXT` record named `_github-pages-challenge-la-silla-schmidt-southern-survey`; add it in Cloudflare, then click *Verify*.
3. **Replace the web records** for the apex `ls4.org`:
   - `A` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www` → `CNAME` to `la-silla-schmidt-southern-survey.github.io`
   (Confirm these against GitHub's current "Managing a custom domain for your GitHub Pages site" docs at cut-over time.)
4. **Set these records to "DNS only" (grey cloud), not "Proxied" (orange cloud)**, at least until GitHub has issued its HTTPS certificate. Proxying blocks GitHub's certificate check.
5. In the repo's *Settings → Pages*, enter `ls4.org` as the custom domain, wait for the DNS check to pass and the certificate to be issued, then tick **Enforce HTTPS**.
6. **Optional, after launch:** switching to "Proxied" adds Cloudflare's CDN and lets you use Cloudflare *Redirect Rules* for real 301 redirects of the renamed URLs (§4.2). If you do, set SSL/TLS mode to **Full (strict)** — "Flexible" causes an endless redirect loop with GitHub Pages. GitHub Pages alone is already fast for a static site, so this is not required.
7. Do the switch at a quiet time; Cloudflare DNS changes take effect within minutes. Keep the WordPress site untouched until the new site is checked on `https://ls4.org` and `https://www.ls4.org`, then ask Northwestern IT to remove the domain mapping from the NUsites WordPress site.

