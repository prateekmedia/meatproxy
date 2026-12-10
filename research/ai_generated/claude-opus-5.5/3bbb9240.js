export function copyConfig(to, from) {
  const momentProperties = [];

  const COPIED_FIELDS = [
    '_isAMomentObject',
    '_i',
    '_f',
    '_l',
    '_strict',
    '_tzm',
    '_isUTC',
    '_offset',
    '_pf',
    '_locale',
  ];

  function isUndefined(value) {
    return value === undefined;
  }

  for (const field of COPIED_FIELDS) {
    if (!isUndefined(from[field])) {
      to[field] = from[field];
    }
  }

  // Plugins may register extra properties that need to survive cloning.
  for (const prop of momentProperties) {
    const value = from[prop];
    if (!isUndefined(value)) {
      to[prop] = value;
    }
  }

  return to;
}