const BUSINESS_DAYS_TO_SETTLE = 2;

function isBusinessDay(date: Date) {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const isWeekend = date.getDay() === 0 || date.getDay() === 6;
  const isHoliday = (month === 1 && day === 1) || (month === 12 && day === 25);

  return !isWeekend && !isHoliday;
}

/**
 * Spot FX settles in two business days. This skips weekends, New Year's Day
 * and Christmas Day only, not a full holiday calendar.
 */
export function getSettlementDate(tradeDate: Date) {
  const date = new Date(tradeDate);
  let daysLeft = BUSINESS_DAYS_TO_SETTLE;

  while (daysLeft > 0) {
    date.setDate(date.getDate() + 1);
    if (isBusinessDay(date)) daysLeft -= 1;
  }

  return date;
}
