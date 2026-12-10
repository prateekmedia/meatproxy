condition(arg, { getState }) {
  const state = getState()
  const requestState = state[reducerPath]?.queries?.[arg.queryCacheKey]
  const fulfilledVal = requestState?.fulfilledTimeStamp

  // Don't retry a request that's currently in-flight
  if (requestState?.status === 'pending') return false

  // if this is forced, continue
  if (isForcedQuery(arg, state)) return true

  // Pull from the cache unless we explicitly force refetch or qualify based on time
  if (fulfilledVal)
    // Value is cached and we didn't specify to refresh, skip it.
    return false

  return true
},
