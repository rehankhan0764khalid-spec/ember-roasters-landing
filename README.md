# Ember Roasters: Business Landing Page

A fully responsive one-page website for a fictional coffee shop. This is the kind of site small businesses hire freelancers to build.

**Built with:** HTML, CSS, JavaScript (no frameworks, no libraries)

## Features
- Sticky navbar that changes style when you scroll
- Mobile hamburger menu that slides in
- Animated hero section with a coffee cup drawn in pure CSS and counting numbers
- Sections that fade in as you scroll (IntersectionObserver)
- Menu with filter tabs (All / Hot / Cold / Food), generated from a JavaScript array
- Auto-playing testimonial slider with dot navigation
- Contact form with live validation and friendly error messages
- Respects "reduce motion" settings for accessibility

## How to run
1. Open the `01-landing-page` folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html`, then choose **Open with Live Server**.
   (Or just double-click `index.html` to open it in your browser.)

## Files
| File | What it does |
|------|--------------|
| `index.html` | Page structure and content |
| `style.css` | All styling, animations, and mobile layout. Colours live in `:root` variables at the top, so re-branding takes one minute. |
| `script.js` | Navbar, mobile menu, menu filters, scroll animations, counters, slider, form validation |

## What I learned (talking points for interviews)
- **Responsive design** using CSS Grid, `clamp()` for font sizes, and media queries.
- **IntersectionObserver** is more efficient than listening to every scroll event for reveal animations.
- **Data-driven rendering:** the menu is an array of objects turned into HTML with `.map()`, so adding an item means editing data, not HTML.
- **Form validation** with `preventDefault()` and a regular expression for emails.
- **Accessibility:** `aria-label`, `aria-expanded`, and `prefers-reduced-motion`.

## Next steps
- Connect the form to a real service like Formspree or EmailJS so messages arrive by email.
- Deploy it free on GitHub Pages or Netlify.
