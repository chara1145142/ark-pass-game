# Database files

Active database: **SQLite**, initialized from `sqlite-schema.sql` at
`ARK_DB_PATH` (default `data/ark-game.sqlite`).

`001_init.sql`, `002_draw.sql`, and `003_device_guest.sql` are historical
MariaDB migration files kept for reference only. They are not applied by the
SQLite-backed server or by the current bootstrap script.
