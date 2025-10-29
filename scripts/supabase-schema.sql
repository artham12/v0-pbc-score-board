-- ============================================================================
-- PBC SCORE BOARD - COMPLETE SUPABASE SCHEMA
-- ============================================================================
-- This schema includes all tables, relationships, RLS policies, and indexes
-- for the PBC Score Board application with role-based access control.
-- ============================================================================

-- ============================================================================
-- 1. AUTHENTICATION & USERS
-- ============================================================================

-- Users table (extends Supabase Auth)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin', 'admin', 'user')),
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Admin codes for admin access management
CREATE TABLE IF NOT EXISTS admin_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'super_admin')),
  is_active BOOLEAN DEFAULT TRUE,
  expires_at TIMESTAMPTZ,
  created_by UUID NOT NULL REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  used_at TIMESTAMPTZ,
  used_by UUID REFERENCES users(id) ON DELETE SET NULL
);

-- Admin audit logs
CREATE TABLE IF NOT EXISTS admin_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  target_table TEXT,
  target_id TEXT,
  old_values JSONB,
  new_values JSONB,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- 2. PLAYERS & PROFILES
-- ============================================================================

-- Players table
CREATE TABLE IF NOT EXISTS players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  photo_url TEXT,
  bio TEXT,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Player statistics (denormalized for performance)
CREATE TABLE IF NOT EXISTS player_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID NOT NULL UNIQUE REFERENCES players(id) ON DELETE CASCADE,
  total_matches INT DEFAULT 0,
  wins INT DEFAULT 0,
  losses INT DEFAULT 0,
  points INT DEFAULT 0,
  win_rate DECIMAL(5, 2) DEFAULT 0,
  rank INT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Player photos (for admin upload management)
CREATE TABLE IF NOT EXISTS player_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  photo_url TEXT NOT NULL,
  uploaded_by UUID NOT NULL REFERENCES users(id) ON DELETE SET NULL,
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- 3. MATCHES & RESULTS
-- ============================================================================

-- Matches table
CREATE TABLE IF NOT EXISTS matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_date TIMESTAMPTZ NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('normal', 'competition')),
  competition_id UUID REFERENCES competitions(id) ON DELETE SET NULL,
  status TEXT NOT NULL CHECK (status IN ('pending', 'ongoing', 'completed')),
  winner_team INT,
  team1_score INT DEFAULT 0,
  team2_score INT DEFAULT 0,
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Match teams (2v2 format)
CREATE TABLE IF NOT EXISTS match_teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  team_number INT NOT NULL CHECK (team_number IN (1, 2)),
  player1_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  player2_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  score INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(match_id, team_number)
);

-- Match results (detailed scoring)
CREATE TABLE IF NOT EXISTS match_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  team_number INT NOT NULL,
  points_earned INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- 4. COMPETITIONS
-- ============================================================================

-- Competitions table
CREATE TABLE IF NOT EXISTS competitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  competition_date TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('upcoming', 'ongoing', 'completed')),
  format TEXT DEFAULT '2v2',
  max_players INT DEFAULT 8,
  created_by UUID NOT NULL REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Competition participants
CREATE TABLE IF NOT EXISTS competition_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  competition_id UUID NOT NULL REFERENCES competitions(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(competition_id, player_id)
);

-- Competition standings
CREATE TABLE IF NOT EXISTS competition_standings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  competition_id UUID NOT NULL REFERENCES competitions(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  wins INT DEFAULT 0,
  losses INT DEFAULT 0,
  points INT DEFAULT 0,
  rank INT,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(competition_id, player_id)
);

-- ============================================================================
-- 5. WEEKLY STATISTICS
-- ============================================================================

-- Weekly player statistics
CREATE TABLE IF NOT EXISTS weekly_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  week_start DATE NOT NULL,
  week_end DATE NOT NULL,
  matches INT DEFAULT 0,
  wins INT DEFAULT 0,
  losses INT DEFAULT 0,
  points INT DEFAULT 0,
  win_rate DECIMAL(5, 2) DEFAULT 0,
  rank INT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(player_id, week_start)
);

-- Weekly recaps (top performers)
CREATE TABLE IF NOT EXISTS weekly_recaps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  week_start DATE NOT NULL,
  week_end DATE NOT NULL,
  player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
  rank INT NOT NULL,
  points INT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(week_start, player_id)
);

-- ============================================================================
-- 6. GLOBAL SETTINGS
-- ============================================================================

-- Settings table
CREATE TABLE IF NOT EXISTS settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  description TEXT,
  updated_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- 7. INDEXES FOR PERFORMANCE
-- ============================================================================

CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_admin_codes_code ON admin_codes(code);
CREATE INDEX idx_admin_codes_is_active ON admin_codes(is_active);
CREATE INDEX idx_admin_logs_admin_id ON admin_logs(admin_id);
CREATE INDEX idx_admin_logs_created_at ON admin_logs(created_at);
CREATE INDEX idx_players_email ON players(email);
CREATE INDEX idx_players_is_active ON players(is_active);
CREATE INDEX idx_player_stats_rank ON player_stats(rank);
CREATE INDEX idx_matches_match_date ON matches(match_date);
CREATE INDEX idx_matches_mode ON matches(mode);
CREATE INDEX idx_matches_status ON matches(status);
CREATE INDEX idx_matches_competition_id ON matches(competition_id);
CREATE INDEX idx_match_teams_match_id ON match_teams(match_id);
CREATE INDEX idx_match_results_match_id ON match_results(match_id);
CREATE INDEX idx_match_results_player_id ON match_results(player_id);
CREATE INDEX idx_competitions_status ON competitions(status);
CREATE INDEX idx_competitions_date ON competitions(competition_date);
CREATE INDEX idx_competition_standings_rank ON competition_standings(rank);
CREATE INDEX idx_weekly_stats_player_id ON weekly_stats(player_id);
CREATE INDEX idx_weekly_stats_week_start ON weekly_stats(week_start);
CREATE INDEX idx_weekly_recaps_week_start ON weekly_recaps(week_start);

-- ============================================================================
-- 8. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE competitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE competition_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE competition_standings ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_recaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Users: Public read, authenticated users can read their own profile
CREATE POLICY "Users can read their own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Super admins can read all users" ON users
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role = 'super_admin'
    )
  );

-- Admin codes: Only super admins can manage
CREATE POLICY "Super admins can manage admin codes" ON admin_codes
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role = 'super_admin'
    )
  );

-- Admin logs: Only super admins can view
CREATE POLICY "Super admins can view admin logs" ON admin_logs
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role = 'super_admin'
    )
  );

-- Players: Public read, admins can manage
CREATE POLICY "Anyone can read players" ON players
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage players" ON players
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Player stats: Public read
CREATE POLICY "Anyone can read player stats" ON player_stats
  FOR SELECT USING (true);

-- Player photos: Public read, admins can manage
CREATE POLICY "Anyone can read player photos" ON player_photos
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage player photos" ON player_photos
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Matches: Public read, admins can manage
CREATE POLICY "Anyone can read matches" ON matches
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage matches" ON matches
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Match teams: Public read, admins can manage
CREATE POLICY "Anyone can read match teams" ON match_teams
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage match teams" ON match_teams
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Match results: Public read, admins can manage
CREATE POLICY "Anyone can read match results" ON match_results
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage match results" ON match_results
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Competitions: Public read, admins can manage
CREATE POLICY "Anyone can read competitions" ON competitions
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage competitions" ON competitions
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Competition participants: Public read, admins can manage
CREATE POLICY "Anyone can read competition participants" ON competition_participants
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage competition participants" ON competition_participants
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Competition standings: Public read, admins can manage
CREATE POLICY "Anyone can read competition standings" ON competition_standings
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage competition standings" ON competition_standings
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'super_admin')
    )
  );

-- Weekly stats: Public read
CREATE POLICY "Anyone can read weekly stats" ON weekly_stats
  FOR SELECT USING (true);

-- Weekly recaps: Public read
CREATE POLICY "Anyone can read weekly recaps" ON weekly_recaps
  FOR SELECT USING (true);

-- Settings: Public read, super admins can manage
CREATE POLICY "Anyone can read settings" ON settings
  FOR SELECT USING (true);

CREATE POLICY "Super admins can manage settings" ON settings
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND role = 'super_admin'
    )
  );

-- ============================================================================
-- 9. FUNCTIONS & TRIGGERS
-- ============================================================================

-- Function to update player stats
CREATE OR REPLACE FUNCTION update_player_stats()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE player_stats
  SET
    total_matches = (
      SELECT COUNT(*) FROM match_results WHERE player_id = NEW.player_id
    ),
    wins = (
      SELECT COUNT(DISTINCT match_id) FROM match_results mr
      JOIN matches m ON mr.match_id = m.id
      WHERE mr.player_id = NEW.player_id AND m.winner_team = mr.team_number
    ),
    losses = (
      SELECT COUNT(DISTINCT match_id) FROM match_results mr
      JOIN matches m ON mr.match_id = m.id
      WHERE mr.player_id = NEW.player_id AND m.winner_team != mr.team_number
    ),
    points = COALESCE((
      SELECT SUM(points_earned) FROM match_results WHERE player_id = NEW.player_id
    ), 0),
    updated_at = NOW()
  WHERE player_id = NEW.player_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for updating player stats
CREATE TRIGGER trigger_update_player_stats
AFTER INSERT OR UPDATE ON match_results
FOR EACH ROW
EXECUTE FUNCTION update_player_stats();

-- Function to log admin actions
CREATE OR REPLACE FUNCTION log_admin_action()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO admin_logs (admin_id, action, target_table, target_id, new_values, created_at)
  VALUES (
    auth.uid(),
    TG_ARGV[0],
    TG_TABLE_NAME,
    NEW.id::TEXT,
    row_to_json(NEW),
    NOW()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 10. INITIAL DATA
-- ============================================================================

-- Insert default settings
INSERT INTO settings (key, value, description) VALUES
  ('logo_url', '/pbc-logo.png', 'PBC Logo URL'),
  ('primary_color', '#00FFFF', 'Primary brand color (Electric Blue)'),
  ('accent_color', '#FF2D95', 'Accent color (Neon Pink)'),
  ('secondary_color', '#32FF7E', 'Secondary color (Lime Green)'),
  ('win_points', '50', 'Points awarded for a win'),
  ('loss_points', '20', 'Points awarded for a loss'),
  ('weekly_reset_day', 'Monday', 'Day of week for weekly reset'),
  ('competition_format', '2v2', 'Default competition format'),
  ('max_competition_players', '8', 'Maximum players in a competition')
ON CONFLICT (key) DO NOTHING;
