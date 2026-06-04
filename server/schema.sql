-- Lanternhaven — the one tiny table that backs cross-device persistence.
-- A "player" is a nickname + age (no passwords); their whole save is one JSON blob.
-- Run this once against your RunCloud MySQL database (see server/README.md).

CREATE TABLE IF NOT EXISTS players (
  id          VARCHAR(120) PRIMARY KEY,         -- slug(nickname) + '-' + age
  nickname    VARCHAR(80)  NOT NULL DEFAULT '',
  age         INT          NOT NULL DEFAULT 0,
  data        LONGTEXT     NOT NULL,            -- { settings, progress, world, events }
  updated_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
