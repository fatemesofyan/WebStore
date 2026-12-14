# Fragrance profile (source 15.1)

The existing normalized model contains `fragranceFamily`, `accords: [{id, name, intensity}]`, and `notes[].ingredients: [{id, name, imageUrl}]`. Intensity is a relative 0–100 score, not ingredient concentration. Invalid or missing intensity stays null and is rendered as a label, not an invented meter. Known scores are sorted descending.

The Dior and Coco mock entries now include explicitly illustrative scores, not measured or verified fragrance data. `accordIntensityIsDemo: true` displays a conspicuous explanation in the UI and in accessible meter labels. **Replace/remove demo scores and the flag before exposing real catalog data to shoppers.** A real API may provide valid intensity values with the flag absent/false. If intensity is not available, omit it or send null.

Ten local WebP ingredient illustrations are generated from an AI-created botanical contact sheet for visual prototyping. They are not verified botanical photographs. They are stored under `public/images/fragrance-notes/` and supplied as mock image URLs. Ambroxan has no fabricated botanical image. Production catalog images should be supplied/validated by the backend; local or configured allowlisted HTTPS URLs are supported by the existing adapter and Next image configuration.

The profile uses existing brand tokens, a header and family label, three compact note rows, and a contrasting accord panel, stacked on smaller screens. No new dependencies or JSX files are needed. Other page sections, gallery, purchase, header and footer are unchanged.
