# Database Setup Instructions

## Quick Setup (SQLite - Recommended for Development)

1. **Create `.env.local` file** in the root directory with:
   ```
   DATABASE_URL="file:./dev.db"
   ```

2. **Generate Prisma Client:**
   ```bash
   npm run db:generate
   ```

3. **Push schema to database:**
   ```bash
   npm run db:push
   ```

4. **Seed the database:**
   ```bash
   npm run db:seed
   ```

That's it! The database file `dev.db` will be created in the `prisma/` directory.

## Production Setup (PostgreSQL)

If you want to use PostgreSQL instead:

1. **Update `prisma/schema.prisma`:**
   Change line 9 from:
   ```prisma
   provider = "sqlite"
   ```
   to:
   ```prisma
   provider = "postgresql"
   ```

2. **Update `.env.local`:**
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/pesu_academy?schema=public"
   ```

3. **Run the same commands:**
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```

## Troubleshooting

- **Error: Environment variable not found**: Make sure `.env.local` exists in the root directory
- **Error: Cannot find module '@prisma/client'**: Run `npm install` first
- **Error: Database connection failed**: Check your DATABASE_URL format

