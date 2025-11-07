# Design Guidelines: Local Network Web Server

## Design Approach

**Selected Framework:** Material Design principles with a technical/developer-focused aesthetic
**Rationale:** This is a utility application focused on server status and navigation. Users need clarity, immediate information visibility, and straightforward interaction patterns.

## Design Principles

1. **Information Hierarchy:** Server status and network details must be immediately visible
2. **Technical Clarity:** Present technical information (IP, port, routes) in scannable formats
3. **Professional Simplicity:** Clean, uncluttered interface that instills confidence
4. **Responsive Utility:** Must work flawlessly across devices on the network

## Typography

**Font Family:** 
- Primary: Inter (via Google Fonts CDN)
- Code/Technical: JetBrains Mono (for IP addresses, ports, routes)

**Hierarchy:**
- Hero/Headers: text-4xl to text-5xl, font-semibold
- Section Titles: text-2xl, font-semibold
- Body Text: text-base, font-normal
- Technical Info: text-lg, font-mono
- Labels: text-sm, font-medium, uppercase tracking-wide

## Layout System

**Spacing Scale:** Consistent use of Tailwind units: 4, 6, 8, 12, 16, 24
- Component padding: p-6 or p-8
- Section spacing: mb-8 or mb-12
- Container max-width: max-w-4xl
- Page padding: px-6 py-12

**Grid System:**
- Single column for main content (centered)
- 2-column grid for server info cards (grid-cols-1 md:grid-cols-2)
- Route list in single column with clean separation

## Core Components

### Homepage Layout

**Header Section:**
- Server status indicator (pill-shaped badge with "Server Running" + green dot)
- Main heading: "Local Web Server"
- Subtitle with current timestamp/uptime

**Server Information Panel:**
- Card-based layout with subtle border
- Display: Local IP Address, Port, Network Interface
- Use mono font for technical values
- Copy-to-clipboard button for IP address
- Each info item: label (small, uppercase) + value (large, mono)

**Available Routes Section:**
- Clean list of routes/pages
- Each route as clickable card with:
  - Route path (mono font)
  - Brief description
  - Chevron/arrow indicator
- Hover state with subtle elevation

**Navigation:**
- Minimal top nav bar with logo/title left, optional links right
- Fixed or sticky positioning
- Include home link and system status indicator

### Interior Pages

**Consistent Layout:**
- Breadcrumb navigation showing current path
- Page title with route path displayed
- Content area with generous padding
- "Back to Home" link prominently placed

## Component Library

**Status Badge:**
- Rounded-full pill shape
- Icon (dot) + text layout
- Variants: success (green), warning (yellow), error (red)

**Information Cards:**
- Subtle border, no shadow or very light shadow
- Consistent padding (p-6)
- Organized label-value pairs
- Monospace font for technical values

**Route Cards:**
- Full-width cards with left-aligned content
- Route path in monospace
- Description in regular font
- Right-aligned navigation indicator (→ or chevron)
- Subtle hover elevation/border change

**Buttons:**
- Primary: Solid background for main actions (Copy IP, Navigate)
- Secondary: Border outline for secondary actions
- Icon buttons for utility actions
- All buttons include hover/active states (background darkening, scale)

**Icons:**
- Use Heroicons via CDN
- Icons for: Server, Network, Check (status), Copy, ChevronRight
- Size: w-5 h-5 for inline icons, w-6 h-6 for standalone

## Interactions

**Minimal Animations:**
- Smooth transitions on hover states (150ms duration)
- Fade-in on page load for content areas
- No scroll-triggered animations
- Subtle scale transform on button/card hover (scale-105)

## Page Structure

**Homepage Sections (in order):**
1. Header with status badge
2. Server information panel (2-column grid on desktop)
3. Available routes list
4. Footer with minimal info (server version, timestamp)

**Spacing Between Sections:** mb-12 or mb-16

## Accessibility

- All interactive elements keyboard accessible
- Clear focus indicators on all clickable items
- Semantic HTML (nav, main, section, article)
- ARIA labels for icon buttons
- Proper heading hierarchy (h1 → h2 → h3)
- Sufficient color contrast for all text

## Images

**No hero images required** - This is a utility interface focused on information delivery. Any decorative elements should be minimal geometric patterns or subtle background textures if needed.

---

**Key Deliverable:** A clean, professional server status dashboard that prioritizes information clarity and ease of navigation. The design should feel modern and trustworthy without unnecessary visual complexity.