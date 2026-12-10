export function diff(input, units, asFloat) {
  const MS_PER_SECOND = 1e3;
  const MS_PER_MINUTE = 6e4;
  const MS_PER_HOUR = 36e5;
  const MS_PER_DAY = 864e5;
  const MS_PER_WEEK = 6048e5;

  function monthDiff(a, b) {
    if (a.date() < b.date()) {
      return -monthDiff(b, a);
    }

    const wholeMonths = (b.year() - a.year()) * 12 + (b.month() - a.month());
    const anchor = a.clone().add(wholeMonths, 'months');

    let adjust;
    if (b - anchor < 0) {
      const prevAnchor = a.clone().add(wholeMonths - 1, 'months');
      adjust = (b - anchor) / (anchor - prevAnchor);
    } else {
      const nextAnchor = a.clone().add(wholeMonths + 1, 'months');
      adjust = (b - anchor) / (nextAnchor - anchor);
    }

    return -(wholeMonths + adjust) || 0;
  }

  if (!this.isValid()) {
    return NaN;
  }

  const that = cloneWithOffset(input, this);
  if (!that.isValid()) {
    return NaN;
  }

  const zoneDelta = (that.utcOffset() - this.utcOffset()) * MS_PER_MINUTE;
  const unit = normalizeUnits(units);

  let output;
  switch (unit) {
    case 'year':
      output = monthDiff(this, that) / 12;
      break;
    case 'month':
      output = monthDiff(this, that);
      break;
    case 'quarter':
      output = monthDiff(this, that) / 3;
      break;
    case 'week':
      output = (that - this) / MS_PER_WEEK;
      break;
    case 'day':
      output = (that - this) / MS_PER_DAY;
      break;
    case 'hour':
      output = (that - this) / MS_PER_HOUR;
      break;
    case 'minute':
      output = (that - this) / MS_PER_MINUTE;
      break;
    case 'second':
      output = (that - this) / MS_PER_SECOND;
      break;
    default:
      output = that - this;
  }

  return asFloat ? output : absFloor(output);
}