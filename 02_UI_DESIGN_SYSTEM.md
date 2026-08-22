# TravelViet — UI/UX Design System

## Visual direction
Create a modern Vietnamese travel booking interface:
- Bright.
- Spacious.
- Premium but approachable.
- White primary background.
- Strong blue as the main brand color.
- Optional warm accent for prices/CTAs.
- Rounded cards.
- Subtle shadows.
- Clear hierarchy.
- Large destination imagery.

Do not make the design look like a generic admin template on customer-facing pages.

## Suggested palette
Use CSS variables so colors can be changed centrally:
- `--color-primary: #1264d6`
- `--color-primary-dark: #0b4da8`
- `--color-accent: #ff7a00`
- `--color-text: #1f2937`
- `--color-muted: #6b7280`
- `--color-border: #e5e7eb`
- `--color-bg: #ffffff`
- `--color-bg-soft: #f7f9fc`
- `--color-success: #16a34a`
- `--color-danger: #dc2626`

## Typography
Prefer a modern sans-serif stack:
`Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`

Vietnamese text must render correctly.

## Header
Desktop:
- Logo: Du Lịch Việt / TravelViet.
- Home.
- Flights.
- Tours.
- Airlines.
- Cart.
- Login/Register or user menu.

Mobile:
- Hamburger menu.
- Compact cart badge.

## Hero
Home hero should use a high-quality travel image or gradient-backed visual.
Search card should overlap or sit prominently below the hero title.

Suggested headline:
`Khám phá Việt Nam và thế giới cùng TravelViet`

Suggested supporting copy:
`Tìm chuyến bay, tour du lịch và hành trình phù hợp với bạn.`

## Cards
Tour/flight cards:
- Border radius: 12–16px.
- Clear price hierarchy.
- Consistent CTA.
- Hover elevation.
- Image aspect ratio 3:2 for 600x400 thumbnails.

## Filter sidebar
- Sticky on desktop where appropriate.
- Collapsible sections.
- Checkbox/radio controls.
- Price sorting controls.
- Clear filters button.

## Detail pages
Use a two-column desktop layout:
- Main content.
- Summary/booking card.

On mobile stack vertically.

## Admin design
Admin can use a denser dashboard:
- Sidebar.
- Top bar.
- KPI cards.
- Charts.
- Tables.
- Modal confirmations.

Still retain TravelViet branding.

## Notifications
Use toast notifications for:
- Added to cart.
- Removed from cart.
- Login success/failure.
- Saved successfully.
- Validation errors.
- Booking completed.

## Empty states
Every list must have a meaningful empty state, e.g.:
`Không tìm thấy chuyến bay phù hợp với bộ lọc hiện tại.`

## Accessibility
- Labels for every input.
- Visible keyboard focus.
- Buttons must have meaningful labels.
- Do not rely on color alone.
- Alt text for meaningful images.
- Decorative images use empty alt.
