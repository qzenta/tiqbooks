# Blog Post Images — Drop Article Photos Here

Place article cover images here. They are used as background images on blog post cards and hero banners.

## Naming convention
Use the blog post **slug** as the filename:

| Filename | Post |
|----------|------|
| `ghana-exits-imf-programme.jpg` | Ghana Exits IMF Programme |
| `starting-a-business-in-ghana-challenges.jpg` | Why Starting a Business in Ghana Is Challenging |
| `ghana-tax-updates-2026.jpg` | Ghana Tax Updates for 2026 |
| `gra-compliance-guide.jpg` | Complete Guide to GRA Compliance |

## Tips
- Minimum width: **800px**
- JPG format preferred
- Bright, high-contrast images work best as the blog card overlays text on top

## To use a local image instead of the gradient card
In `app/resources/page.tsx`, change the post's `bg` to:
```tsx
bg: "url('/images/blog/your-image.jpg') center/cover no-repeat",
```
