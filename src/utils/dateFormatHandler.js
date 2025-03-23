import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export const dateFormats = {
  DDMMYYYY_dash: "DD-MM-YYYY",
  YYYYMMDD_dash: "YYYY-MM-DD",
  ddMMMyyyy_mon: "DD-MMM-YYYY",
  ddMMMyyyy_mon_HHmmss: "DD-MMM-YYYY HH:mm:ss",
  YYYYMMDDHHMMSS_dash: "YYYY-MM-DDTHH:mm:ss",
  hhMMA: "hh:mm A",
  ISO: "ISO",
};

export function getNow() {
  return dayjs();
}

export function formatDate(date, dateFormat) {
  if (dateFormat === dateFormats.ISO) {
    return dayjs(date).toISOString();
  } else {
    return dayjs(date).format(dateFormat);
  }
}

export function parseDate(dateString, dateFormat) {
  return dayjs(dateString, dateFormat);
}

export function parseDateToLocalFromUTC(dateString) {
  const localTimeZone = dayjs.tz.guess();
  const dayLocal = dayjs.utc(dateString).tz(localTimeZone);
  return dayLocal.format();
}

export function formatTimeStringToLocalFromUTC(dateString, timeFormat) {
  const dayLocal = parseTimeToLocalFromUTC(dateString);
  return dayLocal.format(timeFormat);
}

export function parseTimeToLocalFromUTC(dateString) {
  const localTimeZone = dayjs.tz.guess();
  const dayLocal = dayjs.utc(dateString).tz(localTimeZone);
  return dayLocal;
}

export function formatTimeToLocalFromUTC(dateTime, timeFormat) {
  return dateTime.format(timeFormat);
}
