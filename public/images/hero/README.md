# Hero Images — Drop Your Ghana Photos Here

Place high-quality photos in this folder to replace the Unsplash stock images currently in the hero slider.

## Required files

| Filename | Slide | Recommended content |
|----------|-------|---------------------|
| `slide-1.jpg` | Bookkeeping & Payroll | Accountant at desk with laptop, Ghanaian office setting |
| `slide-2.jpg` | IFRS Reporting | Professional presenting financial reports / boardroom |
| `slide-3.jpg` | GRA Tax & RGD Compliance | Government building, official meeting, or busy Accra CBD |

## Tips
- Minimum width: **1920px** for crisp display on large screens
- Format: JPG preferred (smaller file size)
- The slide overlay adds a semi-transparent dark-green tint for readability — photos with bright or outdoor scenes work best

## To switch from Unsplash to local photos
In `components/HeroSlider.tsx`, change each `imageUrl` from the Unsplash URL to the local path:

```tsx
imageUrl: "/images/hero/slide-1.jpg",   // instead of the https://images.unsplash... URL
```
