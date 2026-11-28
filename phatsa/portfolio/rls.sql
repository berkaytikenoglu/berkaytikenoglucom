-- Only the site's server (secret key) may write; the inbox is read in the panel (owner role, no RLS).
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS contact_messages_server_insert ON contact_messages;
CREATE POLICY contact_messages_server_insert ON contact_messages FOR INSERT
  WITH CHECK (current_setting('app.key_kind', true) = 'secret');
COMMENT ON POLICY contact_messages_server_insert ON contact_messages IS 'Yalnızca sitenin sunucusu (sk_ anahtarı) mesaj ekler; okuma yalnızca panelden.';
DROP POLICY IF EXISTS contact_messages_server_read ON contact_messages;
CREATE POLICY contact_messages_server_read ON contact_messages FOR SELECT
  USING (current_setting('app.key_kind', true) = 'secret');
COMMENT ON POLICY contact_messages_server_read ON contact_messages IS 'Sunucu anahtarı eklediği satırın yanıtını alabilir (API listeleme kapalı).';

ALTER TABLE feedbacks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS feedbacks_server_insert ON feedbacks;
CREATE POLICY feedbacks_server_insert ON feedbacks FOR INSERT
  WITH CHECK (current_setting('app.key_kind', true) = 'secret');
COMMENT ON POLICY feedbacks_server_insert ON feedbacks IS 'Yalnızca sitenin sunucusu (sk_ anahtarı) geri bildirim ekler; okuma yalnızca panelden.';
DROP POLICY IF EXISTS feedbacks_server_read ON feedbacks;
CREATE POLICY feedbacks_server_read ON feedbacks FOR SELECT
  USING (current_setting('app.key_kind', true) = 'secret');
COMMENT ON POLICY feedbacks_server_read ON feedbacks IS 'Sunucu anahtarı eklediği satırın yanıtını alabilir (API listeleme kapalı).';

-- Moderation flags are set only in the panel; the site cannot pre-mark a message read or a feedback approved/hidden.
CREATE OR REPLACE FUNCTION portfolio_guard() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF current_user <> (SELECT pg_get_userbyid(relowner) FROM pg_class WHERE oid = TG_RELID)
     AND NOT (SELECT rolsuper FROM pg_roles WHERE rolname = current_user) THEN
    IF TG_TABLE_NAME = 'contact_messages' THEN NEW.is_read := false; END IF;
    IF TG_TABLE_NAME = 'feedbacks' THEN NEW.is_approved := true; END IF;
  END IF;
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS contact_messages_guard ON contact_messages;
CREATE TRIGGER contact_messages_guard BEFORE INSERT ON contact_messages FOR EACH ROW EXECUTE FUNCTION portfolio_guard();
DROP TRIGGER IF EXISTS feedbacks_guard ON feedbacks;
CREATE TRIGGER feedbacks_guard BEFORE INSERT ON feedbacks FOR EACH ROW EXECUTE FUNCTION portfolio_guard();
