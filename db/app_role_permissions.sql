-- Run as the database owner after creating the dedicated reskill_app login.
REVOKE ALL PRIVILEGES ON ALL TABLES IN SCHEMA public FROM reskill_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM reskill_app;
GRANT USAGE ON SCHEMA public TO reskill_app;
GRANT INSERT (id,full_name,email,phone,state,programme,beneficiary_type,consent_at,notice_version) ON registrations TO reskill_app;
GRANT SELECT (email,programme) ON registrations TO reskill_app;
GRANT INSERT (id,full_name,email,phone,organisation,area,message,fingerprint,consent_at,notice_version) ON partnership_enquiries TO reskill_app;
GRANT SELECT (fingerprint) ON partnership_enquiries TO reskill_app;
GRANT INSERT (client_key,window_id,count), SELECT (client_key,window_id,count), UPDATE (count) ON submission_limits TO reskill_app;
