<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Task: Navbar component

Create a modern, premium, and fully responsive Navbar for the "Jay Bhavani Dairy" e-commerce website using Next.js (App Router), Tailwind CSS, Framer Motion, and lucide-react.

The navbar should feel elegant, minimal, and trustworthy, similar to premium brands like Apple or high-end food & wellness websites.

### Navbar layout

**Left side**
- Premium logo
- Brand name: Jay Bhavani Dairy

**Center menu**
- Home
- Shop
- Contact

**Right side**
- Premium search bar
- Wishlist icon (heart)
- Shopping cart icon
- Login/profile button — gold "Login" button, changes to profile avatar after login

### Search bar

Desktop:
- Rounded full search bar
- Search icon inside
- Placeholder: "Search dairy products..."
- Smooth focus animation, premium shadow, expands slightly on focus

Mobile:
- Search icon that opens expandable search input

### Wishlist

- Heart icon, hover animation, badge showing wishlist count, smooth scale effect

### Cart

- Shopping bag/cart icon, badge showing cart item count, hover animation
- Clicking opens mini cart drawer (placeholder)

### Profile

Before login: show premium login button.

After login: show circular profile image with dropdown menu:
- My Profile
- Orders
- Wishlist
- Logout

### Scroll effect

- Initially: transparent background over hero
- After scroll: white background, soft shadow, blur effect, smooth transition

### Hover effects

- Nav links: gold underline animation, color transition, smooth hover
- Icons: scale animation, soft background, cursor pointer
- Buttons: lift effect, premium shadow, gold gradient hover

### Mobile responsive

- Desktop: Logo | Menu | Search | Wishlist | Cart | Login
- Tablet: compact search
- Mobile: Logo (left), Search icon / Wishlist / Cart / Hamburger (right)
- Hamburger click opens full-screen mobile menu with Home, Shop, Contact, Login button — slide-in animation via Framer Motion

### Design style

- Background: transparent → white on scroll
- Colors: Primary #8B5E3C, Gold accent #D4AF37, Cream #F8F4EC, White #FFFFFF, Text #222222
- Typography: Heading = Playfair Display, Body = Inter
- Rounded corners, soft shadows, luxury spacing, premium micro-interactions

### Technical requirements

- Next.js App Router
- Tailwind CSS
- Framer Motion
- lucide-react icons
- Fully responsive, accessible, reusable component, clean code, component-based architecture

### Goal

Navbar should immediately communicate trust, quality, and professionalism — modern, elegant, premium, yet simple and user-friendly, suitable for a high-quality dairy e-commerce brand.
