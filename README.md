> [!WARNING]
Early development notice: Porte is an older private project that is now being expanded and made completely open-source. As of 24 December 2026, it has not undergone extensive security testing or independent security audits. Therefore, only free events are currently supported. Paid ticketing and payment processing are intentionally unavailable until the platform has undergone adequate security testing.

![alt text](image.png)

# Porte
An open-source event ticketing and access management platform. Create events, manage registrations, issue digital tickets, and verify entry with QR codes. Built for organisers, communities, and institutions, with self-hosting and privacy at its core.

# How Does it Work?
Porte streamlines the entire event registration and entry process, from creating an event to verifying attendees at the venue.

#### 1. Create an Event
Organisers can create and publish events by providing essential details such as the event name, description, venue, schedule, registration limits and other relevant information.

#### 2. Register for Events
Attendees can browse published events and register for free. Once registration is complete, Porte generates a unique digital ticket for each attendee.

#### 3. Receive Your Ticket
Each registered attendee receives a digital ticket containing a unique QR code. This ticket serves as their admission pass and can be presented at the event venue.

#### 4. Verify Entry
Event organisers and authorised volunteers can scan attendees' QR codes to verify ticket authenticity and registration status, helping prevent duplicate entries.

#### 5. Manage Your Event
Organisers get an overview of registrations and attendance, allowing them to manage attendees and monitor event check-ins from a centralised dashboard.

# Technicals
Built with React, Vite, Lucide icons, `qrcode.react`, and Supabase (Auth, Postgres, Realtime, and Storage).

## Running Locally

### Prerequisites
- Node.js 18+ and npm
- A [Supabase](https://supabase.com) project (optional for UI preview, required for auth, database persistence, live QR tear-off, and image uploads)

### 1. Clone and install dependencies
```bash
git clone https://github.com/rohankishore/Porte.git
cd Porte
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env` and add your Supabase credentials:
```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

### 3. Set up Supabase (Database, Realtime & Storage)
1. Open your Supabase Dashboard -> **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql).
   - Creates `events` and `tickets` tables with Row Level Security (RLS) policies.
   - Enables Realtime on `tickets` for live ticket tear-off when a host scans a QR pass.
   - Creates the public `event-images` storage bucket and upload policies for event cover and gallery images.
2. In **Authentication -> URL Configuration**, add `http://localhost:5173` to **Redirect URLs**.
3. *(Optional)* In **Authentication -> Providers -> Email**, turn off **Confirm email** for instant local sign-ups.

### 4. Start the dev server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Production build
```bash
npm run build
```
