# Working rules

1. Ask the owner before deploying, changing a GitHub or DNS setting, or changing another repository. Show exactly what
   will be done.
2. Say only what is true today. No invented users, quotes, numbers, logos or roadmap. If something is unfinished, say so
   plainly.
3. Show only public things. Never write the name of a private repository or an unannounced tool here, including in
   issues, tests and commit messages. `rigpai/infrastructure` is the one exception: name it, and say nothing of what it
   holds.
4. Publish no email address at `rigp.ai`. Mail there is refused. Contact is through GitHub.
5. Never edit `vendor/rigpai`, and do not change the brand. Use the design system's roles and components. Something
   missing belongs in `rigpai/design`.
6. No cookies, analytics, forms, or requests to other sites. Ship no JavaScript unless a page truly needs it.
7. A page has one address, which ends with a slash. Its canonical address is on `https://rigp.ai/`. Write a link to
   this site with `href()`, so that it works at the test address too.
8. The tools are in `src/data/tools.json` and nowhere else. A page reads an address from there.
9. Test every command a page shows. The example on the yidam page is run by a test.
10. Sell nothing through this site. GitHub does not allow Pages for an online business or a paid service.
11. `rigp.ai` is the only domain of this site. Any other domain redirects to a page here. Never use a wildcard DNS
    record.
12. Never create `rigpai/rigpai.github.io`, and do not verify `rigp.ai` in GitHub's Pages settings yet.
13. Never create or fork `rigpai/yidam`, `rigpai/homebrew-tap`, `goedelsoup/yidam` or `goedelsoup/homebrew-tap`.
14. When you add a check, break it once to prove that it can fail.
15. Do not set up a yidam corpus in this repository.

The site is for developers who already work with coding agents. Its one aim is that a visitor runs yidam's quickstart.
Write plainly, for someone who has never heard of RigpAI or yidam.

Run `mise run check`, `mise run build` and `mise run site` before a pull request. `README.md` explains how to add a
tool, a page or a domain, and has the launch checklist.
