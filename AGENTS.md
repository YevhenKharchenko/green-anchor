# Project instructions

## Architecture and code

- Preserve the existing Vite project structure, configuration and coding
  conventions.
- Use HTML, SCSS, vanilla JavaScript and existing dependencies.
- Reuse existing components, utilities and JavaScript functionality wherever
  possible.
- Do not introduce additional frameworks or unnecessary dependencies.
- Preserve the names of the existing `header`, `footer`, `menu`, `hero`,
  `privacy` and `terms` HTML and SCSS files.
- Other section files may be added, removed or renamed according to the Figma
  design. Update corresponding imports and references.
- Use semantic HTML and accessible interactive elements.

## Styling and responsive design

- Match the provided Figma designs at 375px and 1440px.
- Use mobile-first SCSS.
- Ensure correct responsive behavior between the specified widths without
  introducing a separate tablet layout.
- Reuse existing SCSS variables, mixins and shared styles where appropriate.
- Configure the required Google Fonts and load only the necessary font families
  and weights.

## Design accuracy

- Prioritize visual fidelity to the Figma design.
- Use exact Figma values for typography, spacing, dimensions, colors, borders
  and shadows.
- Do not approximate design properties when exact values are available through
  Figma MCP.
- Match both 375px and 1440px layouts precisely.
- Use flexible CSS layouts rather than unnecessary absolute positioning or fixed
  dimensions.
- Preserve the existing SCSS architecture.

## Images and icons

- All required images are already provided in the `img` directory, organized
  into appropriately named section folders.
- Preserve the existing image filenames and folder structure.
- Identify the correct images based on their filenames, folder names and the
  Figma design.
- If separate mobile and desktop image variants are provided, use the
  appropriate variant for each layout.
- If only one variant of an image is provided, reuse it for both mobile and
  desktop layouts.
- Do not download, generate, duplicate or rename existing images.
- Do not manually optimize, compress, resize or convert images. Image
  optimization is handled by the existing Vite scripts.
- Preserve the existing image optimization configuration.
- Use the existing SVG sprite at `img/sprite.svg`.
- Reuse existing symbol IDs via SVG `<use>` elements.
- Do not regenerate, modify or duplicate the sprite.
- Report any missing or ambiguous assets instead of using placeholders.

## Design references

- Figma screenshots are provided in the root `design-reference/` directory when
  available.
- Use these screenshots alongside Figma MCP design properties to achieve precise
  visual fidelity.
- Use exact Figma values when available rather than estimating values from
  screenshots.
- If Figma MCP is unavailable or its allowance is exhausted, rely on previously
  retrieved design properties and local screenshots.
- Inspect individual reference images only when relevant.
- Treat screenshots as development references, not production assets.
- Do not modify, optimize, import or include reference images in the production
  build.
- Do not commit the `design-reference/` directory.

## Legal pages

- Keep all existing privacy policy and terms and conditions text completely
  unchanged, including game names, company details, dates and contact
  information.
- Adapt the styling of both legal pages to match the new design.
- Preserve their existing routes and filenames.

## Efficiency

- Adapt existing code rather than rewriting working components from scratch.
- Avoid unrelated refactoring and unnecessary file reads.
- Do not inspect `node_modules`, `dist` or other generated files.
- Scope Figma MCP requests to relevant frames and sections.
- Reuse previously retrieved design context.
- Keep plans, explanations and implementation reports concise.
- Use Figma MCP for design context and exact design properties, not for
  downloading images that are already available locally.

## Verification and delivery

- Run the production build and resolve implementation-related errors.
- Check HTML references, SCSS imports, asset paths and JavaScript
  initialization.
- Do not install or configure Playwright or create automated browser tests.
- Report unresolved issues and missing assets.
- Do not commit or push without explicit permission.
