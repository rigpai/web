# RigpAI design system

The parent system. Its tools inherit from it. Built from [rigpai/design](https://github.com/rigpai/design), whose README
explains the layers.

- Read `guidelines/brand.html` for the logo, colours and type. The logo files are in `assets/`, with an app icon
  and an image for shared links. Choose the [light icon](assets/app-icon.svg) or [dark icon](assets/app-icon-dark.svg)
  in 180, 192 or 512 px. Use [social.png](assets/social.png) or [social-dark.png](assets/social-dark.png) for link previews.
  For a full-width preview with “Tools for people and agents who work together.”, use
  [social-description.png](assets/social-description.png) or [social-description-dark.png](assets/social-description-dark.png).
- Copy [the presentation template](guidelines/slides.html) beside the original and edit its sections. Use the arrow
  keys to present, press T to switch themes and print to PDF for one slide per page.
- Read `guidelines/system.html` for what every tool shares: the palette, the type scale, space, corners, shadows and
  motion. Each specimen on it is a `guidelines/*.card.html` file.
- Load `tokens.css`, and use the roles in `tokens/semantic.css`. Do not use a palette colour from `tokens/colors.css` directly.
- Import components from `index.js`. Each has a usage note beside it, in `components/<group>/<Name>.prompt.md`. The page that
  uses them provides React.
- The stylesheet handles hover, press and tooltip visibility in static HTML. React callbacks still need JavaScript.
- Dark mode follows the reader's system. `data-theme="dark"` or `data-theme="light"` on `<html>` forces one.
- Use `--control-border` for text fields and selects, `--field-error-text` for validation and `--notice-error-*` for failed operations.
- `--danger-*` marks only an action that cannot be undone. `--run-*` reports only the outcome of a run.
- `--tone-1-*` and `--tone-2-*` are the brand's first and second hue, for a `Badge` or a `Tag`. A tone sets one label
  apart from another, and means nothing by itself.
- `tokens.json` has every token's final value, for tools that cannot read CSS.
