# Sayan — ECHO Inspired Portfolio

A custom WordPress portfolio theme built for **Sayan Dhar**. It features a monochrome editorial design, responsive layouts, interactive project navigation, and a contact section.

## Features

- Responsive editorial layout
- Sticky desktop navigation and mobile navigation
- Interactive project wheel with previous/next controls
- Keyboard navigation and motion-aware interactions
- Four featured projects with screenshots
- WordPress theme templates
- Custom post type for selected work
- Contact form with validation and spam-protection measures
- Reduced-motion support

## Featured Projects

| Project | Description |
|---|---|
| Relaybox | Webhook inbox and event inspection platform |
| Everwell Clinic | Healthcare website project |
| WalletFlow | Cryptocurrency dashboard prototype |
| PokéCafé | Pokémon-inspired interactive café portfolio |

## Requirements

- WordPress 6.0 or later
- PHP 7.4 or later

## Installation

1. Download or clone this repository.
2. Copy the theme folder into `wp-content/themes/`.
3. Open WordPress Admin.
4. Navigate to Appearance → Themes.
5. Activate **Sayan — ECHO Inspired Portfolio**.
6. Visit Settings → Permalinks and save the settings once.

## Project Structure

```text
sayan-echo-portfolio/
├── assets/
│   ├── js/
│   │   └── portfolio.js
│   └── projects/
│       ├── relaybox/
│       ├── everwell-clinic/
│       ├── walletflow/
│       └── pokecafe/
├── archive-sayan_work.php
├── footer.php
├── front-page.php
├── functions.php
├── header.php
├── index.php
├── page.php
├── single-sayan_work.php
├── style.css
└── README.md
```

## Customization

- Homepage content: `front-page.php`
- Theme setup and project data: `functions.php`
- Styling: `style.css`
- Project wheel interactions: `assets/js/portfolio.js`
- Header and social links: `header.php`
- Footer: `footer.php`
- Project screenshots: `assets/projects/`

## Contact Form

The theme provides the `[sayan_echo_contact]` shortcode.

The form uses WordPress mail functionality. Configure an appropriate SMTP provider on a hosted WordPress site for reliable email delivery.

## Development Notes

This is an original implementation inspired by the visual direction and interaction concepts of the ECHO reference.

It uses CSS-based 3D transforms and browser APIs. It does not reproduce proprietary ECHO visual assets or WebGL shader code.

Do not describe the project as using Three.js, OGL, GSAP, or AI unless those technologies are implemented.

## License

All rights reserved unless otherwise specified. Project screenshots and third-party assets remain subject to their respective owners' rights.