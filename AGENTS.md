<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the studio exploration toggle in SiteNav's shared menu, with state owned by the root layout, so it does not obstruct page content.
- Keep social account URLs and QR images in the single social module under src/lib, so every icon, chip and QR card on the site reads the same values instead of hardcoding links.
