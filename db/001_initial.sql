CREATE TABLE IF NOT EXISTS registrations (
  id uuid PRIMARY KEY,
  full_name varchar(120) NOT NULL,
  email varchar(254) NOT NULL CHECK (email = lower(email)),
  phone varchar(25) NOT NULL,
  state varchar(30) NOT NULL,
  programme varchar(64) NOT NULL CHECK (programme IN ('digital-literacy','artificial-intelligence','cybersecurity','data-analytics','software-development','ui-ux-design','digital-marketing','digital-economy')),
  beneficiary_type varchar(50) NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'received' CHECK (status IN ('received','reviewed','contacted','closed')),
  consent_at timestamptz NOT NULL,
  notice_version varchar(20) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(email,programme)
);
CREATE TABLE IF NOT EXISTS partnership_enquiries (
  id uuid PRIMARY KEY,
  full_name varchar(120) NOT NULL,
  email varchar(254) NOT NULL CHECK (email = lower(email)),
  phone varchar(25) NOT NULL,
  organisation varchar(150) NOT NULL,
  area varchar(100) NOT NULL,
  message varchar(2000) NOT NULL,
  fingerprint char(64) NOT NULL UNIQUE,
  status varchar(20) NOT NULL DEFAULT 'received' CHECK (status IN ('received','reviewed','contacted','closed')),
  consent_at timestamptz NOT NULL,
  notice_version varchar(20) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS registrations_programme_status_idx ON registrations(programme,status,created_at DESC);
CREATE INDEX IF NOT EXISTS registrations_status_idx ON registrations(status,created_at DESC);
CREATE INDEX IF NOT EXISTS partnership_status_idx ON partnership_enquiries(status,created_at DESC);
CREATE TABLE IF NOT EXISTS submission_limits (
  client_key char(64) NOT NULL,
  window_id integer NOT NULL,
  count integer NOT NULL CHECK (count > 0),
  PRIMARY KEY(client_key,window_id)
);
CREATE INDEX IF NOT EXISTS submission_limits_window_idx ON submission_limits(window_id);
