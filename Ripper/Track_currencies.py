#!/usr/bin/env python3
"""Log PVEHammer, Hammer and MagicDust from the game save at a fixed interval.

Usage:
    python track_currencies.py "C:/path/to/6abc2e78a7366360333b631b" [interval_seconds]

Appends to pvehammer_log.csv (time, PVEHammer, Hammer, MagicDust) and keeps a raw
copy of the save in ./save_backups/ whenever any balance changes.
Run plot_rates.py to graph the per-hour rates.
"""
import csv, os, shutil, struct, sys, tempfile, time
from datetime import datetime

LOG = "pvehammer_log.csv"
BACKUPS = "save_backups"
HEADER = ["time", "PVEHammer", "Hammer", "MagicDust"]
CURRENCIES = {"PVEHammer": b"idler_currency_PVEHammer",
              "Hammer": b"idler_currency_Hammer",
              "MagicDust": b"idler_currency_MagicDust"}
BIGINT_MARKER = b"\xff\xff\x1aSystem.Numerics.BigInteger"


def _double(data, pos):
    if pos < 0 or pos + 8 > len(data):
        return None
    v = struct.unpack("<d", data[pos:pos + 8])[0]
    return int(v) if (0 <= v < 1e15 and v == int(v)) else None


def read_value(data, key):
    s = data.find(key)
    if s < 0:
        return None
    # Layout B: the first BigDouble record carries type metadata (MagicDust is this one).
    # Anchor on the BigInteger header just before the key: the value is a double 20 bytes before it.
    m = data.rfind(BIGINT_MARKER, max(0, s - 140), s)
    if m >= 0:
        return _double(data, m - 20)
    # Layout A: plain record, value is a double 41 bytes before the key.
    return _double(data, s - 41)


def read_all(path):
    fd, tmp = tempfile.mkstemp(suffix=".sav")
    os.close(fd)
    try:
        shutil.copy2(path, tmp)              # copy first so we never read a half-written file
        data = open(tmp, "rb").read()
    finally:
        os.remove(tmp)
    return {name: read_value(data, key) for name, key in CURRENCIES.items()}, data


def prepare_log():
    if os.path.exists(LOG):
        with open(LOG, newline="") as f:
            first = next(csv.reader(f), [])
        if first != HEADER:                  # old single-currency log: keep it, start a new file
            n = 0
            while os.path.exists(f"pvehammer_log_old{n or ''}.csv"):
                n += 1
            os.rename(LOG, f"pvehammer_log_old{n or ''}.csv")
    if not os.path.exists(LOG):
        with open(LOG, "w", newline="") as f:
            csv.writer(f).writerow(HEADER)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    path = sys.argv[1]
    interval = int(sys.argv[2]) if len(sys.argv) > 2 else 300
    os.makedirs(BACKUPS, exist_ok=True)
    prepare_log()
    last = None
    while True:
        stamp = datetime.now().isoformat(timespec="seconds")
        try:
            vals, raw = read_all(path)
        except OSError as e:
            print(stamp, "read failed:", e)
            time.sleep(interval)
            continue
        if any(v is None for v in vals.values()):
            print(stamp, "could not parse", [k for k, v in vals.items() if v is None],
                  "(save format may have changed)")
        else:
            row = [vals[n] for n in HEADER[1:]]
            if row != last:
                with open(os.path.join(BACKUPS, stamp.replace(":", "-") + ".sav"), "wb") as b:
                    b.write(raw)
            with open(LOG, "a", newline="") as f:
                csv.writer(f).writerow([stamp] + row)
            print(stamp, dict(zip(HEADER[1:], row)))
            last = row
        time.sleep(interval)


if __name__ == "__main__":
    main()