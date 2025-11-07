# Design Guidelines: Multi-Income Earning Platform

## Design Approach
**Selected System:** Modern SaaS Dashboard Pattern inspired by Linear, Stripe Dashboard, and Notion
**Justification:** Utility-focused platform requiring clear information hierarchy, earnings tracking, and multiple product marketplaces demands a clean, professional interface optimized for efficiency and trust.

---

## Typography System

**Font Families:**
- Primary: Inter (via Google Fonts) - all UI elements, body text
- Accent: Plus Jakarta Sans - headings and emphasis

**Type Scale:**
- Hero/Dashboard Headers: text-4xl to text-5xl, font-bold
- Section Titles: text-2xl to text-3xl, font-semibold
- Card Headers: text-lg to text-xl, font-semibold
- Body Text: text-base, font-normal
- Labels/Meta: text-sm, font-medium
- Small Print: text-xs, font-normal

**Hierarchy Rules:**
- Dashboard metrics: Oversized numbers (text-4xl) with small labels (text-xs)
- Product titles: text-lg, font-semibold
- Earnings displays: text-3xl, font-bold for amounts

---

## Layout & Spacing System

**Tailwind Spacing Primitives:** Consistently use units of **2, 4, 6, 8, 12, 16, 20**

**Grid Structure:**
- Container: max-w-7xl mx-auto px-4 md:px-6 lg:px-8
- Dashboard: Two-column layout (sidebar + main content area)
- Sidebar: w-64 fixed on desktop, collapsible on mobile
- Main content: Responsive grid for cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)

**Spacing Application:**
- Section padding: py-12 md:py-16
- Card padding: p-6 md:p-8
- Component gaps: gap-4 to gap-8
- Between sections: mb-12 md:mb-16

---

## Component Library

### Navigation
**Sidebar Navigation:**
- Fixed left sidebar (hidden on mobile, drawer on tablet)
- Logo at top (h-12)
- Navigation items with icons (Heroicons)
- Spacing between items: space-y-2
- Active state: Slight emphasis without color reference

**Top Bar:**
- Fixed header with user profile, notifications
- Height: h-16
- Right-aligned utility items (gap-4)

### Dashboard Cards

**Earnings Overview Cards:**
- 4 cards in grid (1 per earning method)
- Large number display at top (text-4xl)
- Title below (text-sm)
- Trend indicator/icon
- Padding: p-6
- Rounded corners: rounded-xl
- Subtle elevation treatment

**Referral Tier Tracker:**
- Progress bar showing current tier (0-20, 20-100, 100+)
- Display: Current tier, clients referred, next tier milestone
- Large commission amount (text-3xl) with tier label

### Product/Tool Cards

**AI Tools Marketplace Cards:**
- Product image placeholder (aspect-ratio-square)
- Tool name (text-lg font-semibold)
- Original price with strikethrough (text-sm)
- Discounted price (text-xl font-bold)
- Resale suggestion range
- CTA button (w-full)
- Card structure: rounded-lg with padding p-4

**E-commerce Product Grid:**
- 3-column grid on desktop, 2 on tablet, 1 on mobile
- Product image (aspect-ratio-4/3)
- Product name, price, quick action button
- Hover state: Subtle lift effect

### Forms & Inputs

**Standard Form Elements:**
- Input fields: h-12, rounded-lg, px-4
- Labels: text-sm font-medium, mb-2
- Form sections: space-y-6
- Multi-step forms with progress indicator

**Referral Link Generator:**
- Input with copy button (input-group pattern)
- Social share buttons row (gap-2)

### Data Display

**Earnings Table:**
- Responsive table for transaction history
- Columns: Date, Source, Amount, Status
- Alternating row treatment
- Mobile: Stack as cards

**Analytics Dashboard:**
- Chart area for referral growth
- Stats grid (2x2 on desktop)
- Time period selector (tabs)

---

## Page-Specific Layouts

### Landing Page (Marketing)
**Structure:**
- Hero: Full-width, h-screen with centered content
  - Large headline (text-5xl md:text-6xl)
  - Subheadline (text-xl)
  - Dual CTA buttons (flex gap-4)
  - Hero image: Success/earning themed illustration
- 4 Income Methods Section: 4-column grid showcasing each method with icon, title, description
- How It Works: 3-step visual timeline
- Referral Tier Breakdown: Visual tier chart with commission amounts
- Social Proof: Testimonial cards (2-column grid)
- Final CTA: Centered with form

### Dashboard (User Area)
**Layout:**
- Sidebar navigation (w-64)
- Main content area with top stats row (4 cards)
- Quick Actions section
- Recent Activity feed
- Chart/Analytics section

### Marketplace Pages
**AI Tools & Products:**
- Filter sidebar (w-72, collapsible on mobile)
- Main grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Sticky top bar with search and view toggles
- Pagination at bottom

### Referral Dashboard
**Dedicated Referral Page:**
- Hero stat: Total earnings (prominent)
- Tier progress visualization
- Referral link generator section
- Referrals table with status
- Share tools section

---

## Images

**Landing Page Hero:** 
Professional illustration or photo showing success/earnings concept - person working on laptop with charts/growth indicators. Full-width background treatment with overlay ensuring text readability.

**Dashboard Empty States:**
Friendly illustrations for each section when no data exists (e.g., "No products yet", "Start referring friends")

**Product/Tool Thumbnails:**
Placeholder images for AI tools (software interface screenshots) and e-commerce products (product photos)

**Trust Badges/Logos:**
Partner logos, payment method icons in footer

---

## Interactions & Micro-animations

**Use Sparingly:**
- Hover states on cards: Subtle elevation change
- Button press states: Slight scale (transform scale-95)
- Dashboard number counters: Count-up animation on load (once only)
- NO scroll-triggered animations
- NO complex page transitions

---

## Responsive Behavior

**Breakpoints:**
- Mobile: Base (< 768px) - Single column, stacked navigation
- Tablet: md (768px+) - 2-column grids, collapsible sidebar
- Desktop: lg (1024px+) - Full multi-column layouts, fixed sidebar

**Mobile-First Adjustments:**
- Sidebar becomes bottom nav or hamburger menu
- Tables convert to stacked cards
- Multi-column grids collapse to 1-2 columns
- Reduce padding (p-4 instead of p-8)

---

## Icon System
Use **Heroicons** (outline style) via CDN for consistency across:
- Navigation items
- Earning method indicators
- Product category icons
- Action buttons
- Status indicators