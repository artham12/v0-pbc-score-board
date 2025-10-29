# PBC Score Board - Supabase Integration Guide

## Overview

This document provides complete instructions for integrating the PBC Score Board application with Supabase, including database setup, API endpoints, authentication flows, and best practices.

---

## 1. Database Setup

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your **Project URL** and **Anon Key** (for client-side)
4. Note your **Service Role Key** (for server-side only)

### Step 2: Execute Schema

1. Go to **SQL Editor** in Supabase Dashboard
2. Create a new query
3. Copy the entire content from `scripts/supabase-schema.sql`
4. Execute the query
5. Verify all tables are created

### Step 3: Enable Storage

1. Go to **Storage** in Supabase Dashboard
2. Create a new bucket named `player-photos`
3. Set it to **Public**
4. Create another bucket named `competition-images`
5. Set it to **Public**

---

## 2. Environment Variables

Create a `.env.local` file in your project root:

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Super Admin Credentials (for development only)
SUPER_ADMIN_USERNAME=admin
SUPER_ADMIN_PASSWORD=admin
SUPER_ADMIN_SECRET=PBC2025

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
\`\`\`

---

## 3. Authentication Flows

### Super Admin Login

**Endpoint:** `POST /api/auth/super-login`

**Request:**
\`\`\`json
{
  "username": "admin",
  "password": "admin",
  "secret": "PBC2025"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "user": {
    "id": "uuid",
    "username": "admin",
    "role": "super_admin",
    "email": "admin@pbc.com"
  },
  "session": {
    "access_token": "jwt-token",
    "refresh_token": "refresh-token"
  }
}
\`\`\`

### Admin Login (via Secret Code)

**Endpoint:** `POST /api/auth/admin-login`

**Request:**
\`\`\`json
{
  "code": "ADMIN-CODE-12345"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "user": {
    "id": "uuid",
    "username": "admin-name",
    "role": "admin",
    "email": "admin@pbc.com"
  },
  "session": {
    "access_token": "jwt-token"
  }
}
\`\`\`

---

## 4. API Endpoints

### Authentication

| Endpoint | Method | Description | Auth |
|----------|--------|-------------|------|
| `/api/auth/super-login` | POST | Super admin login | None |
| `/api/auth/admin-login` | POST | Admin login via code | None |
| `/api/auth/logout` | POST | End session | Required |

### Players

| Endpoint | Method | Description | Auth |
|----------|--------|-------------|------|
| `/api/players` | GET | List all players | None |
| `/api/players` | POST | Create player | Admin+ |
| `/api/players/[id]` | GET | Get player details | None |
| `/api/players/[id]` | PUT | Update player | Admin+ |
| `/api/players/[id]` | DELETE | Delete player | Admin+ |
| `/api/players/[id]/photo` | POST | Upload player photo | Admin+ |

### Matches

| Endpoint | Method | Description | Auth |
|----------|--------|-------------|------|
| `/api/matches` | GET | List matches | None |
| `/api/matches` | POST | Create match | Admin+ |
| `/api/matches/[id]` | GET | Get match details | None |
| `/api/matches/[id]` | PUT | Update match | Admin+ |
| `/api/matches/[id]` | DELETE | Delete match | Admin+ |

### Competitions

| Endpoint | Method | Description | Auth |
|----------|--------|-------------|------|
| `/api/competitions` | GET | List competitions | None |
| `/api/competitions` | POST | Create competition | Admin+ |
| `/api/competitions/[id]` | GET | Get competition details | None |
| `/api/competitions/[id]` | PUT | Update competition | Admin+ |
| `/api/competitions/[id]/generate-matches` | POST | Generate matches | Admin+ |

### Leaderboards

| Endpoint | Method | Description | Auth |
|----------|--------|-------------|------|
| `/api/leaderboard/normal` | GET | Normal mode leaderboard | None |
| `/api/leaderboard/competition` | GET | Competition mode leaderboard | None |
| `/api/leaderboard/weekly` | GET | Weekly leaderboard | None |

### Admin Management

| Endpoint | Method | Description | Auth |
|----------|--------|-------------|------|
| `/api/admin/codes` | GET | List admin codes | Super Admin |
| `/api/admin/codes` | POST | Create admin code | Super Admin |
| `/api/admin/codes/[id]` | DELETE | Revoke admin code | Super Admin |
| `/api/admin/logs` | GET | View audit logs | Super Admin |
| `/api/settings` | GET | Get global settings | None |
| `/api/settings` | PUT | Update settings | Super Admin |

---

## 5. Client-Side Integration

### Initialize Supabase Client

Create `lib/supabase-client.ts`:

\`\`\`typescript
import { createBrowserClient } from '@supabase/ssr'

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
\`\`\`

### Server-Side Integration

Create `lib/supabase-server.ts`:

\`\`\`typescript
import { createServerClient, serializeCookieHeader } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Handle cookie setting errors
          }
        },
      },
    }
  )
}
\`\`\`

### Fetch Players Example

\`\`\`typescript
import { supabase } from '@/lib/supabase-client'

export async function getPlayers() {
  const { data, error } = await supabase
    .from('players')
    .select('*, player_stats(*)')
    .eq('is_active', true)
    .order('name')

  if (error) throw error
  return data
}
\`\`\`

### Create Match Example

\`\`\`typescript
export async function createMatch(matchData: {
  match_date: string
  mode: 'normal' | 'competition'
  team1_players: string[]
  team2_players: string[]
  team1_score: number
  team2_score: number
}) {
  const { data: match, error: matchError } = await supabase
    .from('matches')
    .insert({
      match_date: matchData.match_date,
      mode: matchData.mode,
      team1_score: matchData.team1_score,
      team2_score: matchData.team2_score,
      status: 'completed',
      winner_team: matchData.team1_score > matchData.team2_score ? 1 : 2,
    })
    .select()
    .single()

  if (matchError) throw matchError

  // Insert match teams
  const teams = [
    { match_id: match.id, team_number: 1, players: matchData.team1_players },
    { match_id: match.id, team_number: 2, players: matchData.team2_players },
  ]

  for (const team of teams) {
    const { error: teamError } = await supabase
      .from('match_teams')
      .insert({
        match_id: team.match_id,
        team_number: team.team_number,
        player1_id: team.players[0],
        player2_id: team.players[1],
      })

    if (teamError) throw teamError
  }

  return match
}
\`\`\`

---

## 6. Real-Time Subscriptions

### Subscribe to Leaderboard Changes

\`\`\`typescript
import { supabase } from '@/lib/supabase-client'

export function subscribeToLeaderboard(callback: (data: any) => void) {
  return supabase
    .from('player_stats')
    .on('*', (payload) => {
      callback(payload.new)
    })
    .subscribe()
}
\`\`\`

### Subscribe to Match Updates

\`\`\`typescript
export function subscribeToMatches(callback: (data: any) => void) {
  return supabase
    .from('matches')
    .on('UPDATE', (payload) => {
      callback(payload.new)
    })
    .subscribe()
}
\`\`\`

---

## 7. File Upload (Player Photos)

### Upload Player Photo

\`\`\`typescript
export async function uploadPlayerPhoto(
  playerId: string,
  file: File
) {
  const fileName = `${playerId}-${Date.now()}`
  
  const { data, error } = await supabase.storage
    .from('player-photos')
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false,
    })

  if (error) throw error

  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('player-photos')
    .getPublicUrl(fileName)

  // Update player record
  await supabase
    .from('players')
    .update({ photo_url: publicUrl })
    .eq('id', playerId)

  return publicUrl
}
\`\`\`

---

## 8. Weekly Statistics Calculation

### Calculate Weekly Stats

\`\`\`typescript
export async function calculateWeeklyStats(weekStart: Date) {
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekEnd.getDate() + 6)

  const { data: players } = await supabase
    .from('players')
    .select('id')

  for (const player of players || []) {
    const { data: matches } = await supabase
      .from('match_results')
      .select('*, matches(*)')
      .eq('player_id', player.id)
      .gte('matches.match_date', weekStart.toISOString())
      .lte('matches.match_date', weekEnd.toISOString())

    const stats = {
      matches: matches?.length || 0,
      wins: matches?.filter(m => m.matches.winner_team === m.team_number).length || 0,
      losses: matches?.filter(m => m.matches.winner_team !== m.team_number).length || 0,
      points: matches?.reduce((sum, m) => sum + (m.points_earned || 0), 0) || 0,
    }

    stats.win_rate = stats.matches > 0 ? (stats.wins / stats.matches) * 100 : 0

    await supabase
      .from('weekly_stats')
      .insert({
        player_id: player.id,
        week_start: weekStart.toISOString().split('T')[0],
        week_end: weekEnd.toISOString().split('T')[0],
        ...stats,
      })
  }
}
\`\`\`

---

## 9. Security Best Practices

1. **Never expose Service Role Key** in client-side code
2. **Use RLS policies** to enforce access control
3. **Validate all inputs** on both client and server
4. **Use HTTPS** for all API calls
5. **Rotate admin codes** regularly
6. **Log all admin actions** for audit trails
7. **Use environment variables** for sensitive data
8. **Implement rate limiting** on authentication endpoints

---

## 10. Troubleshooting

### Issue: "Permission denied" errors

**Solution:** Check RLS policies and ensure user role is correct in `users` table.

### Issue: Photos not uploading

**Solution:** Verify storage bucket is public and file size is within limits.

### Issue: Real-time subscriptions not working

**Solution:** Ensure Realtime is enabled in Supabase project settings.

### Issue: Admin codes not working

**Solution:** Check if code is active and not expired in `admin_codes` table.

---

## 11. Deployment Checklist

- [ ] Set environment variables in Vercel
- [ ] Enable RLS on all tables
- [ ] Configure storage buckets
- [ ] Test all API endpoints
- [ ] Verify authentication flows
- [ ] Set up monitoring and logging
- [ ] Configure backup strategy
- [ ] Test real-time subscriptions
- [ ] Review security policies
- [ ] Document custom functions

---

## Support

For issues or questions, refer to:
- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Supabase Integration](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- Project GitHub Issues
