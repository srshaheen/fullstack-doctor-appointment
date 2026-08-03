/**
 * Converts a local date (YYYY-MM-DD) and time (HH:mm) string under a specific timezone
 * into a pure UTC date obejct.
 *
 * Example: parseLocalToUTC('2026-08-10', '10:30', 'Asia/Dhaka') -> UTC date Object
 * */

import { parseISO } from "date-fns";
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";

export function parseLocalToUTC(
  dateStr: string,
  timeStr: string,
  timezone: string,
): Date {
  const combinedLocalStr = `${dateStr}T${timeStr}:00`;
  return fromZonedTime(combinedLocalStr, timezone);
}

/**
 * Formates a UTC date obejct (retrieved from PostgreSQL) into a localized string
 * for the given target timezone
 * Example: formatUTCToLocal(utcDate, 'Asia/Dhaka', 'yyyy-MM-DD HH:mm')
 */

export function formatUTCToLocal(
  utcDate: Date | string,
  timezone: string,
  formatStr: string,
): string {
  const date = typeof utcDate === "string" ? parseISO(utcDate) : utcDate;
  return formatInTimeZone(date, timezone, formatStr);
}

/**
 * Computes the exact UTC start and end bounds for a full local calendar day in a target timezone.
 * Critical for high-performance PostgreSQL range index queries
 */

export function getUTCRangeForDay(
  dateStr: string,
  timezone: string,
): { startUTC: Date; endUTC: Date } {
  const startLocal = `${dateStr}T00:00:00`;
  const endLocal = `${dateStr}T23:59:59.999`;

  return {
    startUTC: fromZonedTime(startLocal, timezone),
    endUTC: fromZonedTime(endLocal, timezone),
  };
}

/**
 * Validates wheater a UTC slote time is in the paste relvative to current system time
 */

export function isSlotInPast(utcDate: Date | string): boolean {
  const date = typeof utcDate === "string" ? parseISO(utcDate) : utcDate;
  return date.getTime() < Date.now();
}
