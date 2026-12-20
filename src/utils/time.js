const TIMEZONE = 'Africa/Lagos';
const OFFSET_MINUTES = 60;

function localToUtc(dateStr, timeStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const [hh, mm] = timeStr.split(':').map(Number);
  return new Date(Date.UTC(y, m - 1, d, hh, mm) - OFFSET_MINUTES * 60 * 1000);
}

function weekdayOf(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
function utcToLocalDate(date) {
  const local = new Date(date.getTime() + OFFSET_MINUTES * 60 * 1000);
  return local.toISOString().slice(0, 10);
}

module.exports = { TIMEZONE, localToUtc, weekdayOf, utcToLocalDate };