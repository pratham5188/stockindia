# Indian Stock Market Prediction App - Design Guidelines

## Design Approach
**System-Based Approach** using Material Design principles, optimized for data-heavy financial applications with real-time updates and complex charts. This approach ensures consistency across the dense information architecture while maintaining professional credibility.

## Core Design Elements

### A. Color Palette
**Dark Mode (Primary):**
- Background: 12 8% 8% (deep charcoal)
- Surface: 220 15% 12% (dark blue-gray)
- Primary: 210 90% 55% (professional blue)
- Success: 142 76% 36% (market green)
- Danger: 0 84% 60% (market red)
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 70%

**Light Mode:**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 210 90% 45%
- Text Primary: 0 0% 10%
- Text Secondary: 0 0% 40%

### B. Typography
- **Primary Font:** Inter (Google Fonts) - excellent readability for data
- **Monospace Font:** JetBrains Mono for stock prices and numerical data
- **Hierarchy:** H1(32px/bold), H2(24px/semibold), H3(20px/medium), Body(16px/regular), Caption(14px/regular)

### C. Layout System
**Tailwind Spacing Units:** Consistent use of 2, 4, 6, 8, 12, 16 units
- **Micro spacing:** p-2, m-2 (8px) for tight elements
- **Standard spacing:** p-4, m-4 (16px) for general layout
- **Section spacing:** p-8, m-8 (32px) for major sections
- **Large spacing:** p-16 (64px) for hero sections

### D. Component Library

**Navigation:**
- Top navigation bar with search prominently positioned
- Sidebar navigation for major sections (Dashboard, Stocks, Watchlist, Predictions)
- Breadcrumb navigation for deep stock analysis pages

**Data Display:**
- **Stock Cards:** Compact cards showing price, change %, and mini charts
- **Price Tables:** Sortable tables with alternating row colors for readability
- **Charts:** Dark-themed candlestick and line charts with customizable indicators
- **Metrics Panels:** Grid layout for P/E, Market Cap, Volume data

**Search & Autocomplete:**
- Prominent search bar with instant suggestions dropdown
- Search results categorized by NSE/BSE with company logos
- Recent searches and trending stocks sections

**Prediction Interface:**
- Today's prediction cards with confidence indicators
- Tomorrow's forecast with percentage probability
- Historical accuracy metrics display

**Interactive Elements:**
- Toggle switches for dark/light mode (top-right corner)
- Floating action buttons for watchlist add/remove
- Expandable stock detail cards with smooth animations

### E. Specific Financial App Considerations

**Market Status Indicators:**
- Live market status badge (Open/Closed) with color coding
- Real-time price updates with subtle flash animations
- Index summary bar (NIFTY, SENSEX) always visible

**Responsive Behavior:**
- Mobile: Single column layout with swipeable chart tabs
- Tablet: Two-column layout with condensed sidebar
- Desktop: Full three-column layout with expanded charts

**Data Visualization:**
- Consistent color coding: Green (gains), Red (losses), Blue (neutral)
- Price movements with directional arrows
- Volume bars integrated with price charts
- Technical indicator overlays with toggle controls

The design prioritizes information density while maintaining visual clarity, ensuring traders can quickly scan multiple stocks while accessing detailed analysis when needed. The dark mode optimization reduces eye strain during extended trading sessions.