"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Tahun berjalan menurut browser. `built` = tahun saat situs dibangun, yang tertulis di HTML sampai React siap. */
export function CurrentYear({ built }: { built: number }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => built,
  );
}
