# PESU Academy Reboot

A modern, high-performance replacement for the legacy university ERP system.

## Tech Stack

- **Framework:** Next.js 16+ (App Router)
- **Language:** TypeScript (Strict mode)
- **Styling:** Tailwind CSS + ShadCN UI
- **State/Cache:** TanStack Query (React Query) v5
- **Database:** MySQL (Legacy ERP) via Prisma ORM
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- MySQL database (existing legacy ERP database)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your MySQL connection string:
   ```
   DATABASE_URL="mysql://user:password@localhost:3306/pesu_academy"
   ```

4. Set up the database:
   ```bash
   # Generate Prisma Client
   npm run db:generate

   # Push schema to database (creates tables if they don't exist)
   npm run db:push

   # Seed demo data
   npm run db:seed
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Login Credentials

- **SRN:** `PES1UG23CS254`
- **Password:** `password123`

## Project Structure

```
pesu-reboot/
├── prisma/
│   └── schema.prisma          # MySQL database schema (legacy ERP structure)
├── scripts/
│   └── seed.ts               # Database seeding script
├── src/
│   ├── app/                   # Next.js App Router pages
│   ├── components/
│   │   ├── dashboard/         # Dashboard components
│   │   ├── layout/           # Layout components (Sidebar, Header, etc.)
│   │   └── ui/               # ShadCN UI components
│   └── lib/
│       ├── attendance-utils.ts # Safe Bunk calculator
│       ├── contexts/         # React contexts
│       ├── db/               # Database utilities
│       └── types/            # TypeScript interfaces
```

## Database Schema

The database schema mirrors the legacy ERP structure:
- **Student** - SRN as primary key
- **Course** - courseCode as primary key
- **StudentCourse** - Join table for enrollments
- **Attendance** - Composite key (studentId + courseCode)
- **Marks** - Composite key (studentId + courseCode)

## Key Features

- **Persistent Sidebar** - Never reloads, fixes back-button issues
- **Safe Bunk Calculator** - Calculate attendance safety status
- **GPA Trend Visualization** - Track SGPA/CGPA over semesters
- **Session Resilience** - Offline-first with React Query caching
- **Responsive Design** - Mobile-first with persistent sidebar on desktop
- **PESU Brand Colors** - Official PESU Blue (#0f63a2) throughout

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run db:generate` - Generate Prisma Client
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with demo data
- `npm run db:studio` - Open Prisma Studio

## Important Notes

- **MySQL Compatibility:** The schema is designed to work with existing legacy ERP MySQL database
- **No Data Migration:** We connect to existing tables, not migrating data
- **Composite Keys:** Uses composite primary keys matching legacy structure
- **Persistent Layout:** Sidebar never reloads, ensuring smooth navigation

## License

MIT
