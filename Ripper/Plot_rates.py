#!/usr/bin/env python3
"""Graph per-hour gain rates for PVEHammer, Hammer and MagicDust from pvehammer_log*.csv.

Usage:
    python plot_rates.py [bucket_minutes]     # default 60 -> one point per hour

Reads every pvehammer_log*.csv in the current folder (old single-currency logs too),
shows the graph and saves rates.png. Intervals where a balance dropped (you spent
currency) are skipped for that currency, so spending doesn't distort the rate.
"""
import glob, sys
import pandas as pd
import matplotlib.pyplot as plt

NAMES = ["PVEHammer", "Hammer", "MagicDust"]


def load():
    frames = []
    for path in sorted(glob.glob("pvehammer_log*.csv")):
        df = pd.read_csv(path)
        if "balance" in df.columns:                      # old format: PVEHammer only
            df = df.rename(columns={"balance": "PVEHammer"})[["time", "PVEHammer"]]
        frames.append(df)
    if not frames:
        sys.exit("No pvehammer_log*.csv found in this folder.")
    df = pd.concat(frames, ignore_index=True)
    df["time"] = pd.to_datetime(df["time"])
    return df.sort_values("time").reset_index(drop=True)


def rates(df, name, bucket):
    d = df[["time", name]].dropna().copy()
    d["gain"] = d[name].diff()
    d["hours"] = d["time"].diff().dt.total_seconds() / 3600
    d = d.iloc[1:]
    d = d[(d["gain"] >= 0) & (d["hours"] > 0)]           # skip spending / duplicate stamps
    if d.empty:
        return None, None
    d["bucket"] = d["time"].dt.floor(bucket)
    g = d.groupby("bucket").agg(gain=("gain", "sum"), hours=("hours", "sum"))
    return g["gain"] / g["hours"], d["gain"].sum() / d["hours"].sum()


def main():
    minutes = int(sys.argv[1]) if len(sys.argv) > 1 else 60
    bucket = f"{minutes}min"
    df = load()
    fig, axes = plt.subplots(len(NAMES), 1, sharex=True, figsize=(11, 8))
    for ax, name in zip(axes, NAMES):
        if name not in df.columns:
            ax.set_title(f"{name}: no data"); continue
        series, avg = rates(df, name, bucket)
        if series is None:
            ax.set_title(f"{name}: not enough data yet"); continue
        ax.plot(series.index, series.values, marker="o", ms=3, lw=1.3)
        ax.axhline(avg, ls="--", lw=1, color="gray")
        ax.set_title(f"{name} per hour  (overall average {avg:,.1f}/h)")
        ax.set_ylabel("per hour")
        ax.grid(alpha=0.3)
    axes[-1].set_xlabel("time")
    fig.autofmt_xdate()
    fig.tight_layout()
    fig.savefig("rates.png", dpi=130)
    print("saved rates.png")
    plt.show()


if __name__ == "__main__":
    main()