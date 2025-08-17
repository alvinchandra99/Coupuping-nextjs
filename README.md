# Copuping Next.js Application

A modern Next.js fullstack application for Roblox Robux top-up services, converted from the original HTML-based Copuping website.

## Features

- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Responsive Design**: Mobile-first approach with responsive layouts
- **Form Validation**: Real-time validation with TypeScript type safety
- **API Integration**: RESTful API routes for order processing and username validation
- **Component Architecture**: Modular React components for maintainability
- **Custom Styling**: Tailwind CSS with custom color scheme matching the original design

## Project Structure

```
couping-next/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── check-roblox-username/
│   │   └── confirm-order/
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                   # React components
│   ├── OrderForm/                # Order form sub-components
│   │   ├── AccountData.tsx
│   │   ├── OrderConfirmation.tsx
│   │   ├── PaymentStep.tsx
│   │   └── ProductSelection.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── Modal.tsx
│   ├── OrderForm.tsx
│   └── TestimonialSection.tsx
├── data/                         # Static data
│   └── products.ts
├── types/                        # TypeScript type definitions
│   └── index.ts
├── utils/                        # Utility functions
│   └── validation.ts
└── public/                       # Static assets
```

## Key Components

### OrderForm
The main order form component with multi-step functionality:
1. **Product Selection**: Choose Robux packages
2. **Account Data**: Enter Roblox credentials and backup codes
3. **Order Confirmation**: Select notification method and accept terms
4. **Payment**: QRIS payment integration

### API Routes
- `/api/check-roblox-username`: Validates Roblox usernames
- `/api/confirm-order`: Processes order confirmations

### Validation System
- Real-time form validation
- TypeScript type safety
- Custom validation rules for backup codes and usernames

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Design System

### Colors
- **Primary Background**: `#F5F1EA` (Beige)
- **Primary Text**: `#5D4037` (Dark Brown)
- **Primary Accent**: `#8A9A87` (Sage Green)
- **Secondary Accent**: `#F8C4B4` (Pink)
- **Tertiary Accent**: `#FFDAB9` (Peach Puff)

### Typography
- **Headings**: Baloo 2 (Google Fonts)
- **Body Text**: Lato (Google Fonts)

## Migration from Original

This Next.js application is a complete rewrite of the original HTML-based Copuping website with the following improvements:

1. **Modern Framework**: Migrated from vanilla HTML/CSS/JS to Next.js with TypeScript
2. **Component Architecture**: Modular, reusable React components
3. **Type Safety**: Full TypeScript implementation
4. **API Integration**: Server-side API routes replacing Netlify functions
5. **Enhanced UX**: Improved form validation and user feedback
6. **Performance**: Optimized with Next.js features like automatic code splitting
7. **Maintainability**: Better code organization and documentation

## Production Deployment

The application is ready for deployment on platforms like:
- Vercel (recommended for Next.js)
- Netlify
- Railway
- DigitalOcean App Platform

## Environment Variables

For production deployment, consider adding:
- `NEXT_PUBLIC_API_URL` - API base URL
- `ROBLOX_API_KEY` - For real Roblox API integration
- `PAYMENT_GATEWAY_KEY` - For payment processing

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is proprietary to Copuping.
