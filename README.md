# web

The public site of RigpAI, to be served at `rigp.ai`. It says what RigpAI is, shows its tools, and sends people to each
one. RigpAI (say "rig-pie") makes tools for people and agents who work together.

> **Live at [rigp.ai](https://rigp.ai/).** Every merge into `main` deploys to it.

| Address | Serves |
| --- | --- |
| `/` | What RigpAI is, who it is for, and its tools |
| `/yidam/` | What yidam is, a short example, and where to start |
| `/about/` | Who is behind RigpAI, and how to get in touch |
| `/privacy/` | What the site collects, which is nothing |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | The same list, for search engines and agents |

The site sets no cookies, counts no visits, has no forms, and loads nothing from another site. No page ships
JavaScript.

## Work on it

You need [mise](https://mise.jdx.dev).

```sh
mise trust && mise install
mise run check   # typecheck, lint and test
mise run build   # the site, twice: for rigp.ai and for the test address
npx playwright install chromium   # once, for the next command
mise run site    # both builds, opened in a browser
mise run dev     # the site on this computer, rebuilt on every change
```

The code is TypeScript. Oxlint lints it, Biome formats it and Vitest runs the tests. `npm run format` formats it, and
`npm run screenshots` takes a picture of every page at a phone and a desktop width, in light and dark.

| Where | What |
| --- | --- |
| [`src/data/tools.json`](src/data/tools.json) | The tools: name, description, status and links |
| [`src/views/`](src/views) | The words of each page |
| [`src/lib/pages.ts`](src/lib/pages.ts) | Each page's path, title and description |
| [`src/layouts/Base.astro`](src/layouts/Base.astro) | The frame of every page, and its head |
| [`src/styles/site.css`](src/styles/site.css) | The layout, written with the design system's roles |
| [`site.json`](site.json) | The site's address, and whether it has launched |
| [`vendor/rigpai/`](vendor/rigpai) | A copy of the design system. Never edit it |

Say only what is true today. Explain a borrowed word when it first appears, or leave it out.

## Add or change a tool

Edit [`src/data/tools.json`](src/data/tools.json). The home page, the menu and `llms.txt` are made from it.

```json
{
	"id": "example",
	"name": "Example",
	"status": "Available",
	"description": "What it is, for someone who has never heard of it.",
	"links": { "source": "https://github.com/rigpai/example" }
}
```

`links` may also have `quickstart`, `documentation` and `site`, for a tool that is itself a site. `page` is the tool's page on this site, if it has one. List only
a tool that is public.

**When an address changes**, change it in this file. yidam's addresses will change when it moves to the organization
(goedelsoup/yidam#3248). Then also change its name in [`mise.toml`](mise.toml), and run
`mise lock --platform linux-x64,linux-arm64,macos-arm64`.

## Add a page

1. Write it in `src/views/<Name>.tsx`.
2. Add its path, title and description to [`src/lib/pages.ts`](src/lib/pages.ts), and to the `pages` list there.
3. Add `src/pages/<name>.astro`, copied from [`src/pages/about.astro`](src/pages/about.astro).

A page has one address, which ends with a slash. A campaign is a page too, such as `rigp.ai/<name>`.

## Add a domain

`rigp.ai` is the main address, and `www.rigp.ai` redirects to it. A GitHub Pages site serves one custom domain and its
`www` or apex partner, and
[no other](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages).
So any other domain redirects permanently to a page here. That keeps one site, one set of links and one place to edit.

1. Buy the domain.
2. In `rigpai/infrastructure`, add its DNS zone and a permanent redirect to the page, such as `rigp.ai/<name>`. Nothing
   there redirects a domain yet, so the first one also needs that small service.
3. Add the three records that say the domain sends no mail, as `rigp.ai` has: a null `MX`, an SPF record of
   `v=spf1 -all`, and a DMARC record with `p=reject`.

Never add a wildcard record, such as `*.rigp.ai`. GitHub warns that it lets others take over names under the domain.
A subdomain such as `yidam.rigp.ai` or `tonpa.rigp.ai` belongs to its own repository, and not to this one.

## How it is built

[Astro](https://astro.build) writes static files. The design system's components are React, and
[`src/lib/render.ts`](src/lib/render.ts) renders them to plain HTML during the build, so the browser gets none of
React.

- **The path is a setting.** `SITE_BASE` is `/` at `rigp.ai` and `/web/` at the test address. The deploy workflow asks
  GitHub Pages which one applies.
- **Every page names its address on `rigp.ai`** as its canonical address, at the test address too.
- **One setting decides whether search engines may list the site.** `launched` in [`site.json`](site.json) is `true`.
  While it is `false`, every page says `noindex` and `robots.txt` disallows everything. The "not found" page always
  says `noindex`.

### The design system

[`vendor/rigpai/`](vendor/rigpai) is the `rigpai` bundle of
[rigpai/design v0.2.0](https://github.com/rigpai/design/releases/tag/v0.2.0), unpacked and committed. A test compares
every file with the `SHA256SUMS` that came with it, so a hand edit fails. Something missing from the brand belongs in
`rigpai/design`, and not here.

To move to a newer release:

1. Download `rigpai-v….tar.gz` and `SHA256SUMS` from the release, and check the archive with `shasum -a 256 -c`.
2. Replace `vendor/rigpai/` with the archive's `rigpai/` folder.
3. In [`vendor/rigpai.lock.json`](vendor/rigpai.lock.json), set the release, the archive's checksum, and the checksum
   of the new `vendor/rigpai/SHA256SUMS`.

### Checks

[`check.yaml`](.github/workflows/check.yaml) runs on every pull request. It may only read the repository.

| Job | What it checks |
| --- | --- |
| Test | Types, lint and format |
| Test | `vendor/rigpai` is the release, unchanged |
| Test | The example on the yidam page, run with the real yidam |
| Build | The site builds for `rigp.ai` and for the test address |
| Build | Every internal link and anchor works, at both addresses |
| Build | axe finds no accessibility problem, in light and dark |
| Build | No page asks another site for anything, and none ships JavaScript |
| Build | Every page has one address, which starts with `https://rigp.ai/`, and the sitemap lists the same |
| Build | Pages and `robots.txt` ask search engines to stay away exactly while `launched` is `false` |
| Build | Every page names the picture for a shared link, on `https://rigp.ai/`, and an icon for a home screen |
| Build | Nothing is wider than a narrow phone, and Tab reaches the link that skips to the content |

A change reaches `main` only through a pull request on which both jobs pass. The ruleset that requires this is managed
in `rigpai/infrastructure`.

[`links.yaml`](.github/workflows/links.yaml) asks other sites whether the linked addresses still answer. It runs
weekly and by hand, and never on a pull request, so that someone else's outage cannot block a merge.

[`deploy.yaml`](.github/workflows/deploy.yaml) deploys from `main` only. One job builds and may only read. Another
deploys what it made.

## Launch

The launch is finished, on 30 December 2026. The steps stay as a record of the order, which matters if the site ever
moves. Each one changes something live, so ask the owner before repeating one.

- [x] **1. Deploy to the test address**, `https://rigpai.github.io/web/`. Set the Pages source to GitHub Actions and
      the repository variable `WEB_DEPLOY` to `true`, then run Deploy and review the site together. Waits for: the first
      pull request here.
- [x] **2. Open a pull request in `rigpai/infrastructure`** with the records: `A` and `AAAA` for `rigp.ai`, and a
      `CNAME` from `www` to `rigpai.github.io`. Take the addresses from
      [GitHub's documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
      that day. Do not protect these from deletion: a name that points at Pages with no site behind it can be claimed.
      Waits for: 1.
- [x] **3. Set the custom domain** `rigp.ai` in Pages first, then add the records at once. Waits for: 2. Since this
      step, `main` deploys to `rigp.ai`, and the test address redirects there.
- [x] **4. Turn on Enforce HTTPS** when the certificate is ready, which can take up to a day. Then set `launched` to
      `true` in [`site.json`](site.json), which removes the search engine block. Waits for: 3.
- [x] **5. Check** `https://rigp.ai`, `https://www.rigp.ai`, plain `http`, a deep page such as `/yidam/` with and
      without its final slash, and a missing page. Waits for: 4.
- [x] **6. Add the address** to the organization's GitHub profile. Waits for: 5.

Not part of the launch:

- **Do not verify `rigp.ai` in GitHub's Pages settings yet.** The README of `rigpai/infrastructure` says when.
- **Never create `rigpai/rigpai.github.io`.** If that repository held the domain, every project site without a domain
  of its own would also appear under `rigp.ai`.

## Unfinished

- **The main button is this site's own.** The design system's `Button` can be a link, but its hover colours need
  JavaScript, and this site ships none. [`Action.tsx`](src/components/Action.tsx) is a link styled with the same roles,
  until `rigpai/design` has a stylesheet for components.
- **The `.astro` files are not typechecked.** Astro's checker does not support TypeScript 7 yet. They hold the frame
  of the page and no more, and the rest is in `.ts` and `.tsx` files, which are checked.
- **Other domains.** Nothing redirects one yet. See [Add a domain](#add-a-domain).

## License

The code is under the [MIT License](LICENSE). The text of the pages is under
[CC BY 4.0](LICENSE-TEXT). `vendor/rigpai` keeps its own MIT license, and each font has its own license, the SIL Open
Font License 1.1, beside its files.
