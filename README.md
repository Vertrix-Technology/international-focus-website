# International Focus Website

The corporate website for International Focus, presenting its shared engineering vision and the independent companies operating within its wider ecosystem.

**Production website:** https://internationalfocus.mooo.com

## Technology

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- React Router 7
- Lucide React
- React Icons

## Requirements

- Node.js
- npm

## Getting Started

Clone the repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npx tsc --noEmit` | Run TypeScript type checking |

## Main Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/about` | About International Focus |
| `/companies` | Companies overview |
| `/companies/oblivion-technologies` | Oblivion Technologies |
| `/companies/altair-unmanned-technologies` | Altair Unmanned Technologies |
| `/contact` | Contact page |
| `/privacy-policy` | Privacy Policy |
| `/terms-of-use` | Terms of Use |

## Project Structure

```text
src/
├── app/          Application setup and routing
├── features/     Page and feature-specific components
├── shared/       Shared components and layouts
├── styles/       Design tokens and global styles
└── assets/       Application assets

public/           Static assets, favicon, robots.txt and sitemap.xml
```

## Production Build

Create an optimized production build:

```bash
npm run build
```

Vite generates the deployable application files in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

The production server must support client-side routing by serving `index.html` for application routes while serving existing static assets normally.

## SEO and Metadata

The website includes:

- Route-aware page titles and descriptions.
- Canonical URLs.
- Open Graph metadata.
- Twitter card metadata.
- `public/robots.txt`.
- `public/sitemap.xml`.
- An SVG favicon.

Route-specific metadata is currently updated client-side. Server-side rendering or prerendering may be considered if dependable route-specific metadata is required for social previews and crawlers that do not execute JavaScript.

## Production Considerations

- **Production origin:** `https://internationalfocus.mooo.com`
- **Contact form:** The frontend implementation is complete, but enquiry delivery is not connected to a backend or email service.
- **Legal pages:** The Privacy Policy and Terms of Use require final organisational and legal review before publication.
- **Company information:** Company-specific contact details and additional approved media remain outstanding.
- **Deployment:** Hosting and server configuration are managed separately from this repository.

## Deployment

Deploy the contents of the generated `dist/` directory to the production hosting environment.

The hosting environment should provide:

- HTTPS with a valid TLS certificate.
- Client-side route fallback to `index.html`.
- Appropriate HTTP caching for static assets.
- Correct handling of unknown routes and HTTP 404 responses.
- Public access to the sitemap, robots file and favicon.

---

**International Focus**

*Engineering Ideas Into Real-World Impact.*