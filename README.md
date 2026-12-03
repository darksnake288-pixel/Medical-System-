# XtraClinic
# Demo : [click](https://medical-system-eosin.vercel.app/)
XtraClinic is a responsive medical clinic website built with Next.js. It presents clinic information, medical specialties, team profiles, frequently asked questions, and contact details in a consistent, visitor-friendly interface.

The site uses a navy and teal visual theme, shared navigation and footer components, and responsive layouts intended for mobile, tablet, and desktop screens.

## Project Images

<p align="center">
  <img src="./public/images/cover-about.jpg" alt="XtraClinic medical banner" width="100%" />
</p>

<p align="center">
  <img src="./public/images/img1.png" alt="Doctor consulting with a family" width="48%" />
  <img src="./public/images/img2.jpg" alt="Doctor examining a child" width="40%" />
</p>

## Pages

| Route | Description |
| --- | --- |
| `/` | Home page with an introduction, clinic statistics, an appointment request form, service highlights, clinic benefits, and medical team profiles. |
| `/about` | Clinic overview with experience statistics, an introduction image, and team profiles. |
| `/services` | Ten medical specialties, medical package cards with sample pricing and features, partner logos, and a back-to-top control. |
| `/faq` | Interactive FAQ accordion and a form for submitting a question. |
| `/contact` | Clinic email, phone number, and address, with a contact form. |

The shared navigation provides links to the main sections and a collapsible menu on smaller screens. The shared footer includes the clinic logo, quick links, and contact information.

## Features

- Responsive page layouts and mobile navigation.
- Interactive FAQ accordion.
- Direct email and telephone links using `mailto:` and `tel:`.
- Shared navigation and footer components.
- Medical illustrations, clinic imagery, and specialty and partner graphics.
- Next.js Image component for displaying images.

## Technology Stack

- **Next.js 16** with the App Router
- **React 19**
- **Tailwind CSS 4**
- **react-icons**
- **next/font** for font loading

## Requirements

- Node.js compatible with Next.js 16
- npm

## Getting Started

Install dependencies from the project directory:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run lint` | Run ESLint across the project. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Run the production build. Run `npm run build` first. |

## Project Structure

```text
app/
  about/page.js         Clinic overview and team
  components/
    Footer.jsx          Shared site footer
    Navbar.jsx          Shared site navigation
  contact/page.js       Contact details and form
  faq/page.js           Interactive FAQ
  services/page.js      Specialties and medical packages
  page.js               Home page
  layout.js             Root layout, fonts, and shared components
  globals.css           Global styles and Tailwind CSS setup
  not-found.js          Not-found page
public/
  images/               Clinic, team, and specialty images
```

## Current Scope and Limitations

This project currently provides a front-end interface only. Appointment, contact, and FAQ forms are not connected to an API, database, or form service, so submissions are not delivered or stored. Connect the forms to a backend before using the site to receive real requests.

Some names, statistics, package prices, and contact details are static sample content in the interface. Review and replace them with verified clinic information before deploying the site for public use.
