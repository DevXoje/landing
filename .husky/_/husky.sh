#!/bin/sh
if [ -z "$HUSKY" ]; then
  echo "husky: skipping hook (HUSKY not set)" >&2
  exit 0
fi

if [ -n "$HUSKY_DEBUG" ]; then
  set -x
fi
