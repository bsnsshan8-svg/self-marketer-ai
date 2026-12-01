<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep the screenshot proof gallery in a dedicated ProofWall component with Radix Dialog lightboxes, so focus trapping, Escape, outside-click closing and focus restoration share proven accessible behavior.
- Keep the decorative coin renderer in a lazy CoinScene module mounted by Coin3D only after hydration and while visible; CSS geometry covers mobile, reduced motion, unavailable WebGL and sustained low frame rates without changing layout.
- Share coin yaw calculations in the browser-safe coin-motion module for CSS and WebGL, with untransformed logo textures on outward-facing back planes, so both renderers keep text upright and use the same bounded idle sway.
- Keep supplied PPC facts and client logo metadata in a browser-safe data module with concrete numeric tests, so display animation never changes historical account values.
- Read motion preferences after hydration through the shared hook, so server-rendered animation attributes match the first browser render.
- Use the shared count-up hook with final initial values and a nonzero client-only start on visibility, so SSR and hydration never substitute zero for historical statistics.
- Render graphical headings with one text node and an aria-hidden CSS-generated fill layer, so the scroll-fill effect does not duplicate DOM heading text.
- Keep site-wide Lenis/GSAP orchestration in MotionSystem with client-only setup, reduced-motion and native mobile fallbacks, and complete trigger cleanup, so content remains visible before hydration and interaction stays accessible.
