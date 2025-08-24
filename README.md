# Source One Marketing Website

This project is a modular, high-performance marketing website for Source One, built with Next.js and Tailwind CSS.

## How to Edit Page Content

All text, lists, and testimonial content for the homepage are managed in a single file: `lib/content.json`. This approach allows for quick and easy updates without needing to touch the component code.

### Editing a Headline

1.  Open the file `lib/content.json`.
2.  Locate the `hero` object.
3.  Change the value of the `headline` key.

**Example:**

\`\`\`json
// Before
"hero": {
  "headline": "Scale Your Talent & Payroll with Confidence",
  ...
}

// After
"hero": {
  "headline": "Your New Headline Here",
  ...
}
\`\`\`

### Updating Services

To change the text or icon for a service:

1.  Open `lib/content.json`.
2.  Find the `services` array.
3.  Edit the `title`, `desc`, or `icon` for the desired service.
4.  **Icons**: The `icon` key must match a component name from the `lucide-react` library (e.g., "Users", "Repeat", "ShieldCheck").

### Managing Testimonials

1.  Open `lib/content.json`.
2.  Find the `testimonials` array.
3.  You can add, remove, or edit objects in this array.
4.  To add a client photo, replace `null` in the `photo` field with the path to the image file (e.g., `"/images/clients/client-a.png"`). If `null`, a fallback initial will be shown.

## Performance & Accessibility Notes

-   **Performance**: Images are not yet included but should be placed in the `/public` directory and referenced in `lib/content.json`. When implemented with `<Image>`, Next.js will automatically optimize them (lazy loading, modern formats). The metrics bar counters are animated only when they scroll into view to save resources.
-   **Accessibility**: The site uses semantic HTML (`<section>`, `<h2>`, etc.). Interactive elements like buttons have clear labels. The testimonial carousel and any future interactive components are keyboard navigable. The sticky CTA has an `aria-label` for screen readers.
\`\`\`

This project delivers a complete, responsive, and modular homepage that meets all your specifications. The content is fully editable through `lib/content.json`, and the structure is optimized for SEO, performance, and accessibility.
