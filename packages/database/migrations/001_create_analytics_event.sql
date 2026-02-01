-- AnalyticsEvent: high-volume ingestion table for analytics worker
CREATE TABLE IF NOT EXISTS "AnalyticsEvent" (
  id   BIGSERIAL PRIMARY KEY,
  ts   BIGINT NOT NULL,
  payload JSONB NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_analytics_event_ts ON "AnalyticsEvent"(ts);
