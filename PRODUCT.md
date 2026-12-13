# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Admin: the developer/administrator who manages farm records, crops, harvests, and inventory through a separate admin sign-in.
- Customer: an ordinary website visitor who browses available produce, shops, tracks orders, and manages a profile.

## Product Purpose

AgriTrack connects farm operations with customers. It gives the administrator a place to manage farm activity and gives customers a way to discover produce available from those operations.

## Positioning

Farm records and customer-facing produce share a workflow: a logged harvest updates the crop and produce inventory, making available stock visible in the shop.

## Operating Context

The public homepage is primarily for customers. Customer shopping and sign-in are public-facing; administrator access is separate and discreet.

## Capabilities and Constraints

- Planned admin workflows cover farmers, crops, harvests, supplies, and harvested produce.
- Planned customer workflows cover browsing available produce, cart activity, order history, and profile settings.
- Harvest records should update crop status and add linked produce inventory that can appear in the customer shop.
- The project currently uses Next.js App Router, React, TypeScript, Zustand, Zod, Tailwind CSS, and a JSON Server dependency.
- Authentication and application data are currently mock/demo state; do not present them as production-secure or live backend services.
- Do not expose one customer's private or personalized chat suggestions to other users. Keep customer-facing chat free of unsolicited suggestions.
- Product and harvest records should be validated; quantities and yields cannot be negative, and a harvest date cannot precede planting.

## Brand Commitments

- The product name is AgriTrack.
- The user requests a glassmorphism treatment and supplies the VerdaAgro agriculture-company homepage as a visual reference, not as an exact template.
- Keep admin access distinct from customer access.

## Evidence on Hand

- The project contains demo farmers, crops, harvests, inventory, customer profiles, orders, and a Zustand store at `src/store/agritrack-store.ts`.
- Existing produce and location data are illustrative demo content, not verified claims about real farms or current availability.
- User-provided reference image: VerdaAgro agriculture company homepage.
- User-provided course requirements: ITE 18 Frontend Track Midterm Project Documentation, 2026–2027.

## Product Principles

- Connect farm operations to customer-visible produce through a clear, traceable workflow.
- Make customer shopping simple and keep administrator tools separate.
- Treat demo data and mock authentication honestly.
- Protect customer privacy and make essential flows usable across screen sizes.

## Accessibility & Inclusion

The interface should be responsive and follow basic accessibility standards, including clear labels, readable contrast, and keyboard-usable navigation and controls.
