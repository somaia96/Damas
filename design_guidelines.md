# Design Guidelines: Complaints Management Application

## Design Approach

**System-Based Approach** using principles from Material Design and modern civic tech platforms (like GovTech, Estonia's e-governance). Focus on clarity, accessibility, and efficient information processing for both public users and administrators.

## Core Design Elements

### Typography
- **Primary Font:** Inter or Public Sans (via Google Fonts CDN)
- **Headings:** Font weights 600-700, sizes: text-3xl (hero), text-2xl (page titles), text-xl (section headers), text-lg (card titles)
- **Body Text:** Font weight 400-500, text-base for content, text-sm for metadata/captions
- **Form Labels:** Font weight 500, text-sm, uppercase tracking-wide for clarity

### Layout System
**Spacing Units:** Use Tailwind units of 4, 6, 8, 12, 16, 20, and 24 for consistent rhythm
- Section padding: py-16 md:py-24 for main sections
- Component spacing: gap-6 for grids, space-y-4 for stacked elements
- Container: max-w-7xl for content sections, max-w-2xl for forms

### Component Library

#### Public Interface Components

**Navbar:**
- Fixed top position with subtle shadow
- Logo left-aligned (h-10), navigation links right-aligned
- Desktop: Horizontal menu with text-sm font-medium links, gap-8
- Mobile: Hamburger menu with slide-out drawer

**Homepage Hero:**
- Clean typography-focused header with max-w-3xl centered
- Primary heading (text-4xl md:text-5xl font-bold) + supporting text (text-lg text-opacity-80)
- Single primary CTA button below heading (px-8 py-3 rounded-lg)

**Preview Sections (4 sections):**
- Section title with "Show More" button in header row (flex justify-between items-center)
- 4-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6)
- Cards: Rounded corners (rounded-xl), subtle shadow, padding p-6
- Card structure: Icon/image at top, title (text-lg font-semibold), excerpt (text-sm line-clamp-3), metadata (date/category as text-xs)

**Content Pages (News/Events/Services/Decisions):**
- Page header with title and description
- 3-column grid for cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8)
- Skeleton loaders: Animate pulse, matching card dimensions with rounded rectangles
- Pagination: Centered below grid, numbered buttons with prev/next arrows

**About Page:**
- Intro section with centered text (max-w-4xl)
- Team members carousel: 3 visible cards on desktop, swiper navigation dots below
- Member cards: Circular profile image (w-32 h-32), name (text-xl font-semibold), role (text-sm), brief bio (text-sm)

**Complaint Form:**
- Single column layout (max-w-2xl centered)
- Input fields: Full-width with border (border-2), rounded-lg, p-4, focus ring
- Labels above inputs (mb-2)
- Textarea for complaint (min-h-40)
- Image upload: Dashed border drop zone with file input, preview thumbnail
- Submit button: Full-width on mobile, fixed width on desktop

**Footer:**
- 3-column layout (md:grid-cols-3): About/Quick Links/Contact
- Logo + short description in column 1
- Navigation links in column 2
- Contact info (email, phone, address) in column 3
- Copyright bar at bottom with social media icons

#### Admin Dashboard Components

**Login Page:**
- Centered card (max-w-md) on minimal background
- Logo at top, form title, email + password fields, submit button
- Simple, professional - no decorative elements

**Side Navbar:**
- Fixed left sidebar (w-64) with logo at top
- Vertical navigation list with icons (from Heroicons) + labels
- Active state: Highlighted background, subtle left border indicator
- Sections: News, Events, Services, Decisions, Complaints (each with distinct icon)

**CRUD Interface:**
- Split layout: Form section at top (max-w-3xl), data list below full-width
- Form: Grid layout (md:grid-cols-2 gap-6) for input fields, full-width textarea
- Action buttons: Save (primary), Cancel (secondary) aligned right
- Data list: Card grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3) with Edit/Delete buttons on each card
- Alternative table view for dense data (borders, striped rows for readability)

**Complaints Management:**
- Table layout with columns: ID, Name, Phone, Status, Date, Actions
- Status badges: Pill-shaped (rounded-full px-3 py-1 text-xs font-medium) with distinct styling per category
- Detail modal: Overlay with max-w-2xl centered card, complaint full text, image if present, categorization dropdown
- Action buttons: Mark Complete, Move to Trash, Keep Uncompleted

**Pagination Component:**
- Consistent across all list views
- Number buttons (w-10 h-10 rounded-lg) with current page highlighted
- Max 7 visible page numbers with ellipsis for overflow
- Prev/Next buttons with chevron icons

**Skeleton Loaders:**
- Match exact card/row dimensions
- Animated shimmer effect (animate-pulse)
- Display during initial load and filtering operations

### Icons
Use **Heroicons** (outline style) via CDN for all interface icons - navigation, actions, status indicators

### Images
**Public Interface:**
- Homepage hero: Optional background pattern or minimal geometric shape
- News/Events cards: Thumbnail images (aspect-ratio-16/9, object-cover)
- Services/Decisions: Icon-based (no images)
- About page: Team member headshots (circular crop)
- Complaint form: Image preview after upload

**Admin Dashboard:**
- Minimal decoration - focus on functionality
- Uploaded images shown as thumbnails in tables/cards

### Accessibility
- Form inputs: Consistent border-2, clear focus states with ring-2
- Buttons: Sufficient padding (px-6 py-3), clear hover states
- Table headers: Font-semibold for hierarchy
- Status indicators: Text labels in addition to visual cues
- Skip navigation links for keyboard users

### Animations
**Minimal and purposeful:**
- Skeleton pulse during loading
- Smooth page transitions (fade-in)
- Dropdown/modal animations (scale + fade, duration-200)
- Hover states on interactive elements (subtle transform or opacity changes)