Redesign the SyamZ Garage website into a **Cinematic Motorsport Showroom** experience with heavy imagery, smooth scrolling, and dramatic scroll-triggered animations. Keep full English + Arabic (RTL) bilingual support.

### Preserve the existing informations such as Brand, Tagline , Phone and all details strictly


### Animation & UI Architecture (Install `framer-motion` and `lenis` if needed)
1. **Smooth Inertia Scrolling + Scroll Progress Bar:** Implement smooth scrolling with a razor-thin crimson scroll-progress line fixed at the top of the viewport.
2. **Full-Viewport Parallax Hero:** Edge-to-edge dramatic dark automotive/workshop photography with slow zoom-out (`scale: 1.15 -> 1`) on load, oversized kinetic headline text that splits/slides apart on scroll, floating glassmorphic quick-stats pill (Sharjah Industrial Area 11 • Multi-Bay Facility), and glowing crimson CTA buttons.
3. **Pinned Scroll-Storytelling Section ("The SyamZ Standard"):** A sticky `100vh` split-screen section where scrolling through 5 steps smoothly cross-fades high-resolution imagery on one side (Mechanical Diagnostics → Precision Auto Painting → Ceramic Detailing → Steam Wash → Scheduled Maintenance) while updating animated step counters and descriptions on the other.
4. **Interactive Visual Service Showcase:** Full-bleed image cards with hover image-zoom, diagonal red accent slashes, and smooth modal/drawer inspection with instant "Book This Service" pre-fill.
5. **Before/After Interactive Image Comparison Slider:** A draggable split-image slider showcasing Detailing/Paint restoration results.
6. **Glassmorphic Booking Drawer / Section & Dark Architectural Footer:** Sleek dark booking form with animated step transitions, Arabic/English RTL flip, map card, and legal/TRN credentials.

### Preloader Concept
Implement a **Rolling Workshop Shutter + Speeding Car Telemetry Bar** preloader:
1. Full-screen dark overlay (`#090A0D`) featuring a ribbed industrial garage shutter aesthetic with subtle metallic/crimson trim accents.
2. Centered **SyamZ Garage®** logo (`سيامز مرآب` when Arabic is active) paired with a sleek progress bar where a car/speed indicator moves smoothly from 0% to 100% as the page mounts, leaving a subtle red light trail.
3. Once loaded (keep total duration brisk—around 1.1s–1.5s—and immediately dismissible via a subtle "Skip" button or `prefers-reduced-motion`), the shutter lifts smoothly upward (`y: "-100%"`) with a crisp ease curve to reveal the hero section underneath.
4. Ensure it never traps the user, does not block scroll after completion, works identically in `dir="ltr"` and `dir="rtl"`, and includes a small "Replay Intro" trigger in the footer or header if desired.