# Set Share — Frontend Implementation Plan (All Phases)

> **Goal:** Build a premium, production-ready Next.js frontend for the Set Share peer-to-peer travel & space sharing platform, fully integrated with the completed backend API and real-time WebSocket layer.

---

## Project Context

The **backend is 100% complete** (all 10 phases done) — 12 REST modules, 13 database tables, Socket.IO real-time layer, BullMQ background jobs, Razorpay UPI payments, and DPDP Act 2023 compliance. This plan covers building the **entire frontend** from scratch.

### Key Backend References
- [PLAN.md](file:///c:/Users/docus/OneDrive/Desktop/abhiDocusoft/repo/share_treval/PLAN.md) — Backend architecture & data models
- [FRONTEND_PLAN.md](file:///c:/Users/docus/OneDrive/Desktop/abhiDocusoft/repo/share_treval/FRONTEND_PLAN.md) — API integration guide & endpoint specs
- [openapi.yaml](file:///c:/Users/docus/OneDrive/Desktop/abhiDocusoft/repo/share_treval/docs/openapi.yaml) — OpenAPI specification
- [types/index.ts](file:///c:/Users/docus/OneDrive/Desktop/abhiDocusoft/repo/share_treval/src/types/index.ts) — Shared TypeScript types

---

## Technology Stack Decision

| Layer | Choice | Rationale |
|---|---|---|
| **Framework** | Next.js 14+ (App Router) | SSR/SSG, file-based routing, API routes for BFF, optimized image handling |
| **Language** | TypeScript 5.x | Type safety, shared types with backend |
| **Styling** | Vanilla CSS + CSS Modules | Full control, premium design, no utility-class clutter |
| **State Management** | Zustand | Lightweight, minimal boilerplate, great TS support |
| **HTTP Client** | Axios | Interceptors for token refresh, request/response transforms |
| **Real-Time** | Socket.IO Client | Matches backend Socket.IO server |
| **Maps** | Google Maps JavaScript API | Route polylines, marker animations, India coverage |
| **Payments** | Razorpay Checkout.js | UPI Intent, Collect, QR — matches backend integration |
| **Forms** | React Hook Form + Zod | Validation with same schemas as backend |
| **Charts** | Recharts | Rating visualizations, trip analytics |
| **Fonts** | Google Fonts (Inter, Outfit) | Modern, premium typography |
| **Icons** | Lucide React | Consistent, lightweight icon system |
| **Animations** | Framer Motion | Micro-interactions, page transitions, list animations |
| **QR Codes** | `qrcode.react` | UPI QR code rendering |
| **Date/Time** | `date-fns` | Lightweight date formatting |

---

## Phase Progress Status

- [x] **Phase 1 — Project Scaffolding & Design System Foundation** *(Completed)*
- [x] **Phase 2 — API Client, Auth Store & Authentication Screens** *(Completed)*
- [x] **Phase 3 — Dashboard, Profile & Space Management** *(Completed)*
- [x] **Phase 4 — Offer Publishing & Smart Search** *(Completed)*
- [x] **Phase 5 — Seeker Requests & Booking Lifecycle** *(Completed)*
- [x] **Phase 6 — Meetup Negotiation & Contact Release** *(Completed)*
- [x] **Phase 7 — Real-Time Chat, WebSocket Layer & Live Tracking** *(Completed)*
- [x] **Phase 8 — Payments (UPI Intent, Collect, QR)** *(Completed)*
- [x] **Phase 9 — Reviews, Notifications & Reports** *(Completed)*
- [x] **Phase 10 — Polish, Responsive Design, Performance & SEO** *(Completed)*

---

## [x] Phase 1 — Project Scaffolding & Design System Foundation

### Overview
Bootstrap the Next.js project, configure the development toolchain, and establish the complete design system (tokens, typography, color palette, spacing, component primitives).

---

### 1.1 Project Initialization

#### [NEW] `frontend/` directory (Next.js app)
- Run `npx -y create-next-app@latest ./frontend --typescript --eslint --app --src-dir --import-alias "@/*"` inside the repo root
- Install additional dependencies:
  ```
  npm install axios socket.io-client zustand react-hook-form @hookform/resolvers zod 
  npm install framer-motion lucide-react qrcode.react date-fns
  npm install -D @types/google.maps
  ```

#### [NEW] `frontend/src/styles/globals.css`
- CSS custom properties (design tokens):
  - **Color palette**: Dark mode primary with accent gradients (deep navy `#0A0E1A`, electric blue `#3B82F6`, amber accent `#F59E0B`, emerald success `#10B981`, rose error `#EF4444`)
  - **Typography scale**: Inter for body, Outfit for headings — 8-step type scale (xs → 4xl)
  - **Spacing scale**: 4px base unit, 16-step scale
  - **Border radii**: `sm` (6px), `md` (12px), `lg` (16px), `xl` (24px), `full` (9999px)
  - **Shadows**: 5-level elevation system with colored glow variants
  - **Transitions**: `fast` (150ms), `normal` (250ms), `slow` (400ms) easings
  - **Glassmorphism tokens**: `backdrop-filter`, semi-transparent backgrounds
  - **Z-index scale**: toast (9000), modal (8000), dropdown (7000), header (6000)

#### [NEW] `frontend/src/styles/animations.css`
- Keyframe definitions: `fadeIn`, `slideUp`, `slideDown`, `scaleIn`, `shimmer`, `pulse`, `spin`, `bounce`
- Utility animation classes

---

### 1.2 Core Layout Components

#### [NEW] `frontend/src/components/layout/RootLayout.tsx`
- HTML `<head>` with meta tags (SEO, Open Graph, viewport)
- Google Fonts loading (Inter, Outfit)
- Global providers wrapper (Auth, Socket, Theme)

#### [NEW] `frontend/src/components/layout/AppShell.tsx`
- Authenticated layout wrapper with sidebar/bottom nav + main content area
- Responsive: sidebar on desktop (≥1024px), bottom tab bar on mobile
- Header with notification bell, user avatar, search trigger

#### [NEW] `frontend/src/components/layout/Header.tsx`
- Logo + brand name
- Search bar (desktop) / search icon (mobile)
- Notification bell with unread badge (live via WebSocket)
- User avatar dropdown (Profile, My Spaces, Settings, Logout)

#### [NEW] `frontend/src/components/layout/Sidebar.tsx`
- Navigation links: Home, Search Rides, My Offers, My Requests, My Bookings, Messages, Notifications
- Active state indicator with animated pill
- Collapsed state for more content space

#### [NEW] `frontend/src/components/layout/BottomNav.tsx`
- 5-tab mobile navigation: Home, Search, Create, Bookings, Profile
- Active tab with gradient indicator and subtle scale animation

---

### 1.3 Primitive UI Components

#### [NEW] `frontend/src/components/ui/Button.tsx` + `Button.module.css`
- Variants: `primary` (gradient), `secondary` (outline), `ghost`, `danger`, `success`
- Sizes: `sm`, `md`, `lg`
- States: loading (spinner), disabled, icon-only
- Hover/active micro-animations

#### [NEW] `frontend/src/components/ui/Input.tsx` + `Input.module.css`
- Text input with floating label animation
- Variants: `default`, `search`, `phone` (with country code prefix `+91`)
- Error state with shake animation and error message
- Icon prefix/suffix support

#### [NEW] `frontend/src/components/ui/Card.tsx` + `Card.module.css`
- Glassmorphism card with subtle border glow
- Variants: `default`, `elevated`, `outlined`, `interactive` (hover lift)
- Padding presets: `compact`, `normal`, `spacious`

#### [NEW] `frontend/src/components/ui/Modal.tsx` + `Modal.module.css`
- Portal-based overlay with backdrop blur
- Framer Motion enter/exit animations (scale + fade)
- Close on backdrop click, Escape key
- Sizes: `sm`, `md`, `lg`, `fullscreen`

#### [NEW] `frontend/src/components/ui/Toast.tsx` + `Toast.module.css`
- Toast notification system (success, error, warning, info)
- Auto-dismiss with progress bar
- Stack management (max 3 visible)
- Slide-in from top-right animation

#### [NEW] `frontend/src/components/ui/Badge.tsx`
- Status badges: `active`, `pending`, `completed`, `cancelled`, `paid`
- Dot indicator variant
- Pulsing animation for live states

#### [NEW] `frontend/src/components/ui/Avatar.tsx`
- Image avatar with fallback initials
- Sizes: `xs`, `sm`, `md`, `lg`, `xl`
- Online status indicator dot
- Gradient border variant

#### [NEW] `frontend/src/components/ui/Skeleton.tsx`
- Shimmer loading placeholders
- Variants: `text`, `circular`, `rectangular`, `card`

#### [NEW] `frontend/src/components/ui/EmptyState.tsx`
- Illustrated empty states with icon, title, description, CTA button

#### [NEW] `frontend/src/components/ui/Tabs.tsx`
- Animated underline tab navigation
- Variants: `underline`, `pill`, `segmented`

#### [NEW] `frontend/src/components/ui/Dropdown.tsx`
- Animated dropdown menu with Framer Motion
- Support for icons, dividers, danger items

---

## [x] Phase 2 — API Client, Auth Store & Authentication Screens

### Overview
Set up the Axios HTTP client with automatic token refresh, Zustand auth store, and build the complete authentication flow (Email OTP, Google OAuth).

---

### 2.1 API Infrastructure

#### [NEW] `frontend/src/lib/api/client.ts`
- Axios instance with base URL from `NEXT_PUBLIC_API_URL`
- Request interceptor: attach `Authorization: Bearer <token>` header
- Response interceptor: unwrap `{ data }` envelope
- 401 interceptor: silent token refresh via `/auth/token/refresh`, retry original request
- On refresh failure: clear tokens, redirect to `/login`

#### [NEW] `frontend/src/lib/api/auth.api.ts`
- `requestOtp(email, phone, dpdp_consent)` → `POST /auth/otp/request`
- `verifyOtp(email, phone, code)` → `POST /auth/otp/verify`
- `refreshToken(refresh_token)` → `POST /auth/token/refresh`
- `logout()` → `POST /auth/logout`
- `getGoogleAuthUrl()` → returns `GET /auth/google` URL

#### [NEW] `frontend/src/lib/api/users.api.ts`
- `getProfile()` → `GET /users/me`
- `updateProfile(data)` → `PATCH /users/me`
- `getPublicProfile(userId)` → `GET /users/:id`
- `exportData()` → `GET /users/me/export`
- `deleteAccount()` → `DELETE /users/me`

---

### 2.2 State Management

#### [NEW] `frontend/src/stores/authStore.ts`
- Zustand store with:
  - `user: User | null`
  - `accessToken: string | null`
  - `isAuthenticated: boolean`
  - `isLoading: boolean`
  - Actions: `login()`, `logout()`, `setTokens()`, `refreshSession()`, `hydrateFromStorage()`
- Persist tokens to `localStorage`
- Auto-hydrate on app mount

#### [NEW] `frontend/src/stores/uiStore.ts`
- `isSidebarOpen`, `activeModal`, `toasts[]`
- Actions: `showToast()`, `dismissToast()`, `toggleSidebar()`

---

### 2.3 Auth Screens

#### [NEW] `frontend/src/app/(auth)/login/page.tsx` + `login.module.css`
- **Split-screen layout**: Left side — animated brand illustration / gradient mesh; Right side — login form
- Email input field + phone input with `+91` prefix
- DPDP consent checkbox with link to privacy policy
- "Send OTP" button → calls `requestOtp()`
- "Continue with Google" button → redirects to OAuth URL
- Animated transitions between steps

#### [NEW] `frontend/src/app/(auth)/verify/page.tsx` + `verify.module.css`
- 6-digit OTP input (individual boxes, auto-focus next)
- Auto-submit on 6th digit entry
- Countdown timer for resend (60 seconds)
- "Resend OTP" button (appears after countdown)
- Success animation → redirect to dashboard

#### [NEW] `frontend/src/app/(auth)/layout.tsx`
- Minimal auth layout (no sidebar/header)
- Centered content with animated background (gradient mesh or particles)

#### [NEW] `frontend/src/middleware.ts`
- Next.js middleware for route protection
- Redirect unauthenticated users to `/login`
- Redirect authenticated users away from `/login` to `/dashboard`

---

## [x] Phase 3 — Dashboard, Profile & Space Management

### Overview
Build the main dashboard, user profile management (with DPDP compliance), and the vehicle/space registration CRUD system.

---

### 3.1 Dashboard

#### [NEW] `frontend/src/app/(app)/dashboard/page.tsx` + `dashboard.module.css`
- **Welcome section**: Greeting with user's name, quick action cards
- **Quick Actions Grid** (animated cards):
  - "Offer a Ride" → `/offers/new`
  - "Find a Ride" → `/search`
  - "Post a Request" → `/requests/new`
  - "My Bookings" → `/bookings`
- **Active Trips Widget**: Shows `in_progress` bookings with live status
- **Recent Activity Feed**: Last 5 notifications/booking updates
- **Stats Bar**: Total rides offered, rides taken, average rating (animated counters)

---

### 3.2 Profile Management

#### [NEW] `frontend/src/app/(app)/profile/page.tsx` + `profile.module.css`
- **Profile header**: Avatar (with upload), name, email, phone (masked), rating stars
- **Edit Profile Form**: Name, avatar URL, bio
- **Rating Summary**: Star distribution chart (Recharts bar chart)
- **Reviews Section**: List of reviews received, paginated

#### [NEW] `frontend/src/app/(app)/profile/[userId]/page.tsx`
- Public profile view for other users
- Shows: name, avatar, rating, review count, member since
- No sensitive info (email, phone hidden)

#### [NEW] `frontend/src/app/(app)/settings/page.tsx` + `settings.module.css`
- **Account section**: Email, phone display
- **Privacy section (DPDP)**:
  - "Export My Data" button → downloads JSON file
  - "Delete My Account" button → confirmation modal → calls `DELETE /users/me`
- **Notifications preferences** (future: toggle push/email/SMS)

---

### 3.3 Space/Vehicle Management

#### [NEW] `frontend/src/lib/api/spaces.api.ts`
- `createSpace(data)` → `POST /spaces`
- `getMySpaces()` → `GET /spaces`
- `getSpace(id)` → `GET /spaces/:id`
- `updateSpace(id, data)` → `PATCH /spaces/:id`
- `deleteSpace(id)` → `DELETE /spaces/:id`

#### [NEW] `frontend/src/app/(app)/spaces/page.tsx` + `spaces.module.css`
- **My Spaces List**: Grid/list toggle of registered vehicles/spaces
- Each card shows: type icon, title, capacity, vehicle details, verified badge
- "Add New Space" CTA button (prominent, gradient)

#### [NEW] `frontend/src/app/(app)/spaces/new/page.tsx` + `spaceForm.module.css`
- **Multi-step form** (animated step indicator):
  1. **Type Selection**: Car, Van, SUV, Bike, Boat, Storage, Delivery — icon cards
  2. **Vehicle Details**: Make, model, year, plate number
  3. **Capacity**: Total seats/units, unit type selector
  4. **Review & Submit**: Summary card with all details
- Form validation with Zod + React Hook Form

#### [NEW] `frontend/src/app/(app)/spaces/[id]/edit/page.tsx`
- Pre-populated edit form for existing space
- Delete space option with confirmation modal

---

## [x] Phase 4 — Offer Publishing & Smart Search

### Overview
Build the offer creation flow with map-based origin/destination selection, and the smart two-phase search with scored results.

---

### 4.1 API Layer

#### [NEW] `frontend/src/lib/api/offers.api.ts`
- `createOffer(data)` → `POST /offers`
- `searchOffers(params)` → `GET /offers` (bounding box)
- `matchOffers(params)` → `GET /offers/match` (two-phase scoring)
- `getMyOffers()` → `GET /offers/mine`
- `cancelOffer(id)` → `PATCH /offers/:id/cancel`

---

### 4.2 Create Offer Flow

#### [NEW] `frontend/src/app/(app)/offers/new/page.tsx` + `offerForm.module.css`
- **Multi-step flow**:
  1. **Select Space**: Dropdown of user's registered spaces (or "Add New" link)
  2. **Route Selection**:
     - Google Maps embed with autocomplete search for origin & destination
     - Click-to-place markers on map
     - Auto-draw route polyline between points
     - Display estimated travel time and distance
  3. **Trip Details**:
     - Departure date/time picker
     - Estimated arrival time (auto-calculated from route)
     - Available capacity (≤ space total)
     - Price per unit (INR) with suggested pricing hint
  4. **Review & Publish**: Full trip summary card with map preview

#### [NEW] `frontend/src/components/maps/MapPicker.tsx` + `mapPicker.module.css`
- Google Maps component with:
  - Places Autocomplete input for address search
  - Draggable origin/destination markers
  - Auto-route drawing (Directions API)
  - Geohash computation (client-side for search params)
  - Returns: `{ name, lat, lng, geohash }`

---

### 4.3 Smart Search (Seeker)

#### [NEW] `frontend/src/app/(app)/search/page.tsx` + `search.module.css`
- **Search Bar Panel** (sticky top or collapsible):
  - Origin autocomplete input
  - Destination autocomplete input
  - Departure date/time picker
  - Seats needed selector (1-6)
  - Max price filter (optional, slider)
  - "Search" button
- **Results View** (dual mode toggle):
  - **List View**: Scored offer cards ranked by match score
  - **Map View**: Google Map with pin markers for each offer, info windows on click
- **Offer Card Component** (`OfferCard.tsx`):
  - Provider avatar + name + rating stars
  - Origin → Destination with icons
  - Departure time (relative: "in 3 hours" or absolute)
  - Available seats badge
  - Price per seat (₹)
  - Match score bar (colored segments for origin/dest/time/route/rating)
  - "Book Now" CTA button
- **Sort Options**: Best Match, Lowest Price, Earliest Departure, Highest Rating
- **Empty State**: "No rides found" with illustration + "Post a Request" CTA
- **Loading State**: Skeleton card grid with shimmer animation

#### [NEW] `frontend/src/app/(app)/search/[offerId]/page.tsx` + `offerDetail.module.css`
- **Offer Detail Page**:
  - Full route map with polyline
  - Provider profile card (avatar, name, rating, review count, member since)
  - Trip details: origin, destination, departure, arrival, capacity, price
  - Score breakdown visualization (radar chart or segmented bar)
  - "Book This Ride" button → booking creation

---

## [x] Phase 5 — Seeker Requests & Booking Lifecycle

### Overview
Build seeker standing demand requests and the complete booking lifecycle UI (create → accept/decline → pay → meetup → start → complete).

---

### 5.1 Seeker Requests

#### [NEW] `frontend/src/lib/api/requests.api.ts`
- `createRequest(data)` → `POST /requests`
- `getMyRequests()` → `GET /requests/mine`
- `cancelRequest(id)` → `PATCH /requests/:id/cancel`

#### [NEW] `frontend/src/app/(app)/requests/new/page.tsx` + `requestForm.module.css`
- Form with map-based origin/destination selection
- Flexible departure window: earliest + latest departure time
- Seats needed, max budget (₹) input
- "Post Request" → shows confirmation with "We'll notify you when matched!"

#### [NEW] `frontend/src/app/(app)/requests/page.tsx`
- List of user's open/matched/expired requests
- Status badges, cancel action for open requests
- "Matched!" notification card linking to the matching offer

---

### 5.2 Booking System

#### [NEW] `frontend/src/lib/api/bookings.api.ts`
- `createBooking(offer_id, capacity_reserved)` → `POST /bookings`
- `getMyBookings()` → `GET /bookings` (all user bookings)
- `acceptBooking(id)` → `POST /bookings/:id/accept`
- `declineBooking(id)` → `POST /bookings/:id/decline`
- `cancelBooking(id)` → `POST /bookings/:id/cancel`
- `startTrip(id)` → `POST /bookings/:id/start`
- `completeTrip(id)` → `POST /bookings/:id/complete`

#### [NEW] `frontend/src/app/(app)/bookings/page.tsx` + `bookings.module.css`
- **Tabbed View**: All | Pending | Active | Completed | Cancelled
- **Booking Card Component** (`BookingCard.tsx`):
  - Status badge (color-coded per state machine stage)
  - Origin → Destination
  - Provider/Seeker name + avatar
  - Departure time
  - Seats reserved × price = total
  - Action buttons (context-dependent on status & user role):
    - Provider sees: Accept / Decline (for `pending`)
    - Seeker sees: Cancel (for `pending`/`accepted`)
    - Both see: Pay (for `accepted`), Start Trip (for `meetup_agreed`), Complete (for `in_progress`)

#### [NEW] `frontend/src/app/(app)/bookings/[id]/page.tsx` + `bookingDetail.module.css`
- **Booking Detail Page** — the core trip management screen:
  - **Status Timeline**: Visual step indicator showing booking state machine progression
    ```
    Pending → Accepted → Paid → Meetup Agreed → In Progress → Completed
    ```
  - **Trip Info Card**: Route, times, seats, price breakdown
  - **Provider/Seeker Card**: Avatar, name, rating (phone hidden until meetup agreed)
  - **Action Panel** (state-dependent):
    - `pending`: Accept/Decline buttons (provider), Cancel (seeker)
    - `accepted`: "Pay Now" button → payment flow
    - `paid`: Meetup negotiation section
    - `meetup_agreed`: Contact revealed (phone, WhatsApp link, call button), "Start Trip" button
    - `in_progress`: Live tracking map, "Complete Trip" button
    - `completed`: Review prompt
  - **Chat Section**: Embedded messaging (see Phase 7)
  - **Meetup Section**: Proposal cards (see below)

---

## [x] Phase 6 — Meetup Negotiation & Contact Release

### Overview
Build the meetup proposal flow where provider and seeker negotiate the exact pickup point, and upon agreement, contact details (phone numbers) are released.

---

### 6.1 API Layer

#### [NEW] `frontend/src/lib/api/meetup.api.ts`
- `getActiveProposal(bookingId)` → `GET /meetup/booking/:bookingId`
- `getProposalHistory(bookingId)` → `GET /meetup/booking/:bookingId/history`
- `proposeLocation(bookingId, data)` → `POST /meetup/booking/:bookingId/propose`
- `acceptProposal(proposalId)` → `POST /meetup/proposal/:id/accept`
- `rejectProposal(proposalId)` → `POST /meetup/proposal/:id/reject`

---

### 6.2 Meetup UI Components

#### [NEW] `frontend/src/components/meetup/MeetupNegotiation.tsx` + `meetup.module.css`
- Embedded within booking detail page (visible for `paid` and later statuses)
- **Proposal Timeline**: Shows history of proposals (who proposed, location, time, status)
- **Active Proposal Card**:
  - Map pin showing proposed location
  - Location name, proposed time
  - "Accept" / "Counter-Propose" / "Reject" buttons
- **Propose Form**:
  - Map with search bar for picking meetup location
  - Time picker for proposed meetup time
  - Optional notes field
  - "Propose Meetup" button

#### [NEW] `frontend/src/components/meetup/ContactReleaseBanner.tsx`
- Animated banner that appears when `booking.contact_released` event fires
- Shows:
  - Provider phone number with "Call" and "WhatsApp" action buttons
  - Seeker phone number (for provider view)
- Celebratory animation (confetti or glow effect)
- Privacy notice: "Contact details are shared only after mutual agreement"

---

## [x] Phase 7 — Real-Time Chat, WebSocket Layer & Live Tracking

### Overview
Implement Socket.IO client, booking-scoped real-time chat, typing indicators, status change listeners, and live GPS tracking for in-progress trips.

---

### 7.1 Socket Infrastructure

#### [NEW] `frontend/src/lib/socket/socketClient.ts`
- Socket.IO client singleton with JWT auth handshake
- Auto-reconnect with exponential backoff
- Connection state management
- `connectSocket(token)`, `disconnectSocket()`, `getSocket()`

#### [NEW] `frontend/src/lib/socket/useSocket.ts`
- Custom React hook for socket connection lifecycle
- Auto-connect on auth, disconnect on logout
- Returns: `isConnected`, `socket` instance

#### [NEW] `frontend/src/lib/socket/useBookingSocket.ts`
- Hook for booking-scoped events:
  - Auto-join `booking:{id}` room on mount, leave on unmount
  - Listen: `booking.new_message`, `booking.status_changed`, `booking.contact_released`
  - Emit: `message.send`, `message.typing`, `message.read`, `location.update`
  - Returns: `messages[]`, `isTyping`, `sendMessage()`, `markRead()`

---

### 7.2 Chat UI

#### [NEW] `frontend/src/components/chat/ChatWindow.tsx` + `chat.module.css`
- Full chat interface embedded in booking detail page:
  - **Message List**: Scrollable, auto-scroll to bottom on new messages
  - **Message Bubbles**: Sender-aligned (right = current user, left = other party)
    - Text content, timestamp, read receipt indicator
    - System messages styled differently (centered, muted)
  - **Typing Indicator**: Animated dots when other party is typing
  - **Input Bar**: Text input + send button, triggers `message.typing` on input change
  - **Load More**: Paginated message history (API) + real-time new messages (WebSocket)

#### [NEW] `frontend/src/components/chat/MessageBubble.tsx`
- Individual message component
- Variants: `sent`, `received`, `system`
- Timestamp formatting (relative for recent, absolute for older)

---

### 7.3 Live GPS Tracking

#### [NEW] `frontend/src/components/tracking/LiveTrackingMap.tsx` + `tracking.module.css`
- Google Maps component that shows:
  - **Vehicle marker** with smooth animated movement (interpolated GPS updates)
  - **Route polyline** (origin → destination)
  - **Origin marker** (green) and **Destination marker** (red)
  - **Meetup point marker** (blue, if meetup agreed)
  - **ETA display** overlay
- Listens to `location.update` WebSocket event
- Provider's device streams GPS via `location.update` emit (with geolocation API)

#### [NEW] `frontend/src/hooks/useGeolocation.ts`
- Hook for browser Geolocation API
- Returns: `{ lat, lng, speed, accuracy, error }`
- Configurable update interval
- Used by provider to stream location during `in_progress` trips

---

### 7.4 Notification Listeners

#### [NEW] `frontend/src/stores/notificationStore.ts`
- Zustand store for notification state:
  - `unreadCount: number`
  - `notifications: Notification[]`
  - Actions: `incrementUnread()`, `markRead()`, `addNotification()`
- Listens to `notification.new` WebSocket event
- Hydrates from `GET /notifications/unread-count` on mount

---

## [x] Phase 8 — Payments (UPI Intent, Collect, QR)

### Overview
Integrate Razorpay payment flows — UPI Intent (deep-link to GPay/PhonePe/Paytm), UPI Collect (VPA push), and UPI QR code rendering.

---

### 8.1 API Layer

#### [NEW] `frontend/src/lib/api/payments.api.ts`
- `createOrder(booking_id, payment_method, vpa?)` → `POST /payments/create-order`
- `getPaymentStatus(payment_id)` → `GET /payments/:id/status`

---

### 8.2 Payment UI

#### [NEW] `frontend/src/components/payments/PaymentFlow.tsx` + `payment.module.css`
- **Payment Method Selection** (radio cards with icons):
  - 📱 **UPI Intent** — "Pay via Google Pay, PhonePe, Paytm" (recommended for mobile)
  - 💬 **UPI Collect** — "Enter your UPI ID (e.g. name@okaxis)"
  - 📷 **UPI QR Code** — "Scan with any UPI app"
- **Price Breakdown Card**:
  - Ride cost: ₹X × N seats = ₹Y
  - Platform fee: ₹Z (10%)
  - **Total: ₹(Y+Z)**

#### [NEW] `frontend/src/components/payments/UpiIntentButton.tsx`
- On click: call `createOrder(booking_id, 'upi_intent')`
- Deep-link: `window.open(data.intent_url)` to launch installed UPI app
- Show "Waiting for payment confirmation..." with spinner
- Listen for `booking.status_changed` → `paid` via WebSocket

#### [NEW] `frontend/src/components/payments/UpiCollectForm.tsx`
- VPA input field with validation (`username@bankhandle` format)
- On submit: call `createOrder(booking_id, 'upi_collect', vpa)`
- Show "Payment request sent to your UPI app. Please approve."
- Auto-poll or WebSocket listener for payment confirmation

#### [NEW] `frontend/src/components/payments/UpiQrDisplay.tsx`
- Call `createOrder(booking_id, 'upi_qr')`
- Render QR code using `qrcode.react` with the returned `qr_string`
- Large, centered QR with "Scan with any UPI app" label
- Timer countdown for QR expiry
- WebSocket listener for confirmation

#### [NEW] `frontend/src/components/payments/PaymentSuccess.tsx`
- Animated success state (checkmark animation, confetti)
- Receipt summary: amount, payment ID, timestamp
- "Continue to Meetup Setup" button

---

## [x] Phase 9 — Reviews, Notifications & Reports

### Overview
Build post-trip review submission, notification inbox with real-time updates, and abuse reporting.

---

### 9.1 Reviews

#### [NEW] `frontend/src/lib/api/reviews.api.ts`
- `submitReview(data)` → `POST /reviews`
- `getUserReviews(userId)` → `GET /reviews/user/:userId`

#### [NEW] `frontend/src/components/reviews/ReviewPrompt.tsx` + `review.module.css`
- Modal or inline prompt shown after trip completion
- Star rating input (5 clickable/tappable stars with hover effect)
- Comment text area with character counter
- Provider/Seeker label (who you're reviewing)
- "Submit Review" button

#### [NEW] `frontend/src/components/reviews/ReviewCard.tsx`
- Individual review display: reviewer avatar, name, star rating, comment, date
- Used in profile page and booking detail

#### [NEW] `frontend/src/components/reviews/StarRating.tsx`
- Reusable star rating component
- Display mode (read-only) and input mode (interactive)
- Half-star precision for display, full-star for input
- Animated fill effect

---

### 9.2 Notifications

#### [NEW] `frontend/src/lib/api/notifications.api.ts`
- `getNotifications(params)` → `GET /notifications`
- `getUnreadCount()` → `GET /notifications/unread-count`
- `markRead(id)` → `PATCH /notifications/:id/read`
- `markAllRead()` → `POST /notifications/read-all`

#### [NEW] `frontend/src/app/(app)/notifications/page.tsx` + `notifications.module.css`
- **Notification List**:
  - Grouped by date (Today, Yesterday, Earlier)
  - Each item: icon (by type), title, description, timestamp, unread indicator dot
  - Click → navigate to relevant page (booking, offer, etc.)
  - Swipe-to-mark-read (mobile) / hover button (desktop)
- **Header Actions**: "Mark All Read" button, filter toggle (All / Unread)
- **Real-Time**: New notifications animate into the list via `notification.new` event

#### [NEW] `frontend/src/components/notifications/NotificationBell.tsx`
- Header bell icon with animated unread count badge
- Dropdown preview of latest 5 notifications
- "See All" link to full notifications page
- Badge animates (bounce) on new notification

---

### 9.3 Reports

#### [NEW] `frontend/src/lib/api/reports.api.ts`
- `fileReport(data)` → `POST /reports`

#### [NEW] `frontend/src/components/reports/ReportModal.tsx`
- Modal triggered from booking detail or user profile
- Reason selector: Harassment, Fraud, No-Show, Unsafe Vehicle, Other
- Details text area (required)
- Associated booking auto-linked
- "Submit Report" → confirmation toast

---

## [x] Phase 10 — Polish, Responsive Design, Performance & SEO

### Overview
Final polish pass — responsive design audit, performance optimizations, SEO metadata, PWA configuration, error boundaries, and deployment preparation.

---

### 10.1 Responsive Design Audit

- **Breakpoints**:
  - Mobile: `< 640px` — single column, bottom nav, full-width cards
  - Tablet: `640px – 1024px` — 2-column grid, collapsible sidebar
  - Desktop: `> 1024px` — 3-column layouts, persistent sidebar, spacious padding
- Ensure all pages and components adapt gracefully
- Touch targets ≥ 44px on mobile
- Test map interactions on touch devices

---

### 10.2 Performance Optimization

- **Image Optimization**: Next.js `<Image>` component, WebP format, lazy loading
- **Code Splitting**: Dynamic imports for heavy components (Maps, Charts, QR)
- **Route Prefetching**: Next.js `<Link>` with prefetch for common navigation paths
- **Bundle Analysis**: `next/bundle-analyzer` to identify large dependencies
- **Socket Connection**: Lazy connect (only after auth, disconnect on logout)
- **API Caching**: SWR or React Query patterns for read-heavy endpoints (profile, spaces)

---

### 10.3 SEO & Meta Tags

#### [MODIFY] `frontend/src/app/layout.tsx`
- Dynamic `<title>` and `<meta description>` per page
- Open Graph tags for social sharing
- Structured data (JSON-LD) for trip offerings
- Canonical URLs
- Robots meta tags

#### [NEW] `frontend/src/app/sitemap.ts`
- Auto-generated sitemap for public pages

#### [NEW] `frontend/src/app/robots.ts`
- Robots.txt configuration

---

### 10.4 Error Handling & Edge Cases

#### [NEW] `frontend/src/components/errors/ErrorBoundary.tsx`
- React error boundary with fallback UI
- "Something went wrong" card with retry button
- Error logging to console (production: to monitoring service)

#### [NEW] `frontend/src/app/not-found.tsx`
- Custom 404 page with illustration and navigation links

#### [NEW] `frontend/src/app/error.tsx`
- Custom 500 error page

---

### 10.5 PWA Configuration (Optional / Stretch)

- `next-pwa` plugin for offline support
- Service worker for caching static assets
- Manifest with app icon, splash screen, theme color
- "Add to Home Screen" prompt

---

### 10.6 Deployment Preparation

- Environment variables documentation (`.env.example`)
- Production build validation (`next build`)
- Docker configuration for frontend container
- CI/CD pipeline notes (build → test → deploy)

---

## Verification Plan

### Automated Tests
```bash
# TypeScript type checking
npm run typecheck

# Production build verification
npm run build

# Run linting
npm run lint
```

### Manual Verification
- [x] Auth flow: Email OTP → verify → dashboard → logout → re-login
- [ ] Google OAuth flow: redirect → callback → auto-login
- [ ] Space CRUD: create → list → edit → delete
- [ ] Offer publish: select space → set route → set price → publish → appears in search
- [ ] Smart search: search by route → results with scores → view detail
- [ ] Booking lifecycle: book → provider accept → pay → meetup → start → complete
- [ ] Chat: real-time messages, typing indicators, message history
- [ ] Payment: UPI Intent, Collect, QR → confirmation
- [ ] Meetup: propose → accept → contact released
- [ ] Live tracking: GPS stream → animated marker on map
- [ ] Reviews: post-trip review prompt → submit → shows on profile
- [ ] Notifications: real-time bell badge → inbox → mark read
- [ ] Responsive: test on 320px, 768px, 1024px, 1440px viewports
- [ ] DPDP: data export download, account deletion flow

---

## File Summary (New Files by Phase)

| Phase | Files | Description | Status |
|:---:|:---:|---|:---:|
| 1 | ~20 | Project scaffold, design system, layout, UI primitives | [x] Completed |
| 2 | ~8 | API client, auth store, login/verify screens, middleware | [x] Completed |
| 3 | ~8 | Dashboard, profile, settings, spaces CRUD | [x] Completed |
| 4 | ~5 | Offer creation, smart search, map components | [x] Completed |
| 5 | ~6 | Requests, booking list, booking detail, state machine UI | [x] Completed |
| 6 | ~4 | Meetup negotiation, contact release banner | [x] Completed |
| 7 | ~8 | Socket client, chat, live tracking, geolocation, notifications store | [x] Completed |
| 8 | ~6 | Payment flows (Intent, Collect, QR), success screen | [x] Completed |
| 9 | ~8 | Reviews, notification inbox, reports | [x] Completed |
| 10 | ~6 | Error boundaries, SEO, 404, responsive polish | [x] Completed |
| **Total** | **~79** | Complete production frontend | **10/10 Done** |

> [!IMPORTANT]
> This plan assumes the backend API is running locally at `http://localhost:3000`. The frontend will be developed at `http://localhost:3001` (Next.js default when port 3000 is occupied).

> [!NOTE]
> Each phase is designed to be independently testable. Phase 1-2 must be completed first, but phases 3-9 can be partially parallelized once the foundation is in place.
