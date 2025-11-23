# AT&T Application

A Next.js application with Tailwind CSS 4, Shadcn UI, Auth.js (next-auth v5), Microsoft Entra ID authentication, MongoDB, and Prisma.

## Features

- **Next.js 16** with App Router
- **Tailwind CSS 4** with AT&T brand colors
  - Primary Blue: `#009FDB`
  - Cobalt (Buttons): `#00388F`
- **Shadcn UI** components
- **Auth.js (next-auth v5)** with Microsoft Entra ID provider
- **MongoDB** database with **Prisma** ORM
- **Protected routes** with middleware

## Prerequisites

- Node.js 18+ 
- MongoDB instance (local or cloud)
- Microsoft Entra ID (Azure AD) application registration

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database
DATABASE_URL="mongodb://localhost:27017/att-app?retryWrites=true&w=majority"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Microsoft Entra ID
AUTH_MICROSOFT_ENTRA_ID_ID="your-client-id-here"
AUTH_MICROSOFT_ENTRA_ID_SECRET="your-client-secret-here"
AUTH_MICROSOFT_ENTRA_ID_ISSUER="https://login.microsoftonline.com/<Directory (tenant) ID>/v2.0"
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

**Note:** The `AUTH_MICROSOFT_ENTRA_ID_ISSUER` depends on your tenant configuration:
- **Single tenant only**: `https://login.microsoftonline.com/<Directory (tenant) ID>/v2.0`
- **Multi-tenant**: `https://login.microsoftonline.com/organizations/v2.0`
- **Multi-tenant + Personal**: `https://login.microsoftonline.com/common/v2.0`
- **Personal Only**: `https://login.microsoftonline.com/consumers/v2.0`

If the issuer is not set, it will default to `https://login.microsoftonline.com/common/v2.0`.

### 3. Set Up Microsoft Entra ID

1. Log in to the [Microsoft Entra admin center](https://entra.microsoft.com/)
2. Navigate to **Identity** → **Applications** → **App registrations**
3. Click on **New registration**
4. Give your application a name (this will be displayed to users when they log in)
5. Select the account types you want to allow to log in (this determines your `AUTH_MICROSOFT_ENTRA_ID_ISSUER`)
6. Set the Redirect URI platform to **Web** and add the Callback URI:
   - Development: `http://localhost:3000/api/auth/callback/microsoft-entra-id`
   - Production: `https://your-domain.com/api/auth/callback/microsoft-entra-id`
7. From the application overview page, copy the **Application (client) ID** and paste it in the `AUTH_MICROSOFT_ENTRA_ID_ID` variable
8. Navigate to **Certificates & secrets** and create a new client secret
9. Copy the secret value (this will be hidden when you leave this page) and paste it in the `AUTH_MICROSOFT_ENTRA_ID_SECRET` variable

For more details, see the [Auth.js Microsoft Entra ID documentation](https://authjs.dev/getting-started/providers/microsoft-entra-id).

### 4. Set Up Database

1. Ensure MongoDB is running (local or cloud instance)
2. Update `DATABASE_URL` in `.env` with your MongoDB connection string
3. Push the Prisma schema to the database:

```bash
npm run db:push
```

4. Generate Prisma Client:

```bash
npm run generate
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── api/auth/[...nextauth]/  # Auth.js API routes
│   ├── auth/signin/             # Sign in page
│   ├── page.tsx                 # Protected home page
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles with AT&T colors
├── components/
│   ├── ui/                      # Shadcn UI components
│   ├── sign-in-button.tsx
│   ├── sign-out-button.tsx
│   └── session-provider.tsx
├── lib/
│   ├── auth.ts                  # Auth.js configuration
│   ├── prisma.ts                # Prisma client instance
│   └── utils.ts                 # Utility functions
├── prisma/
│   └── schema.prisma            # Prisma schema for MongoDB
└── middleware.ts                # Auth middleware for protected routes
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:studio` - Open Prisma Studio
- `npm run generate` - Generate Prisma Client

## AT&T Brand Colors

The application uses the following AT&T brand colors:

- **AT&T Blue** (`#009FDB`) - Primary brand color
- **Cobalt** (`#00388F`) - Used for buttons and interactive elements
- **Lime** (`#91DC00`) - Available via CSS variables
- **Mint** (`#49EEDC`) - Available via CSS variables

These colors are defined in `app/globals.css` and can be used throughout the application.

## Authentication

The application uses Microsoft Entra ID for authentication. Users must sign in with their Microsoft account to access protected routes. All routes are protected by default except:

- `/auth/signin` - Sign in page
- `/api/auth/*` - Authentication API routes
- Static assets

## Database

The application uses MongoDB with Prisma ORM. The Prisma schema includes models for:

- `User` - User accounts
- `Account` - OAuth accounts
- `Session` - User sessions
- `VerificationToken` - Email verification tokens

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Auth.js Documentation](https://authjs.dev/)
- [Microsoft Entra ID Provider Documentation](https://authjs.dev/getting-started/providers/microsoft-entra-id)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Shadcn UI Documentation](https://ui.shadcn.com/)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)

## License

Private
