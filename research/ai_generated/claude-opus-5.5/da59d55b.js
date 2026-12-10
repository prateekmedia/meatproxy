export function dayOfYearFromWeeks(year, week, weekday, dow, doy) {
  function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  }

  function daysInYear(year) {
    return isLeapYear(year) ? 366 : 365;
  }

  function firstWeekOffset(year, dow, doy) {
    // Offset (in days, relative to Jan 1) of the first day of week 1.
    // `doy` is (7 + dow - janX), where janX is the first day of January that
    // must belong to the first week of the year.
    const firstWeekDay = 7 + dow - doy;
    const jan1 = new Date(Date.UTC(year, 0, firstWeekDay));
    const firstWeekDayLocal = (7 + jan1.getUTCDay() - dow) % 7;
    return -firstWeekDayLocal + firstWeekDay - 1;
  }

  const localWeekday = (7 + weekday - dow) % 7;
  const weekOffset = firstWeekOffset(year, dow, doy);
  const dayOfYear = 1 + 7 * (week - 1) + localWeekday + weekOffset;

  if (dayOfYear <= 0) {
    const resYear = year - 1;
    return { year: resYear, dayOfYear: daysInYear(resYear) + dayOfYear };
  }

  const yearLength = daysInYear(year);
  if (dayOfYear > yearLength) {
    return { year: year + 1, dayOfYear: dayOfYear - yearLength };
  }

  return { year, dayOfYear };
}
