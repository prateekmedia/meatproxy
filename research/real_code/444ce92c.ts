init(api, { serializeQueryArgs }, context) {
  const anyApi = api as any as Api<
    any,
    Record<string, any>,
    string,
    string,
    ReactHooksModule
  >
  const { buildQueryHooks, buildMutationHook, usePrefetch } = buildHooks({
    api,
    moduleOptions: {
      batch,
      useDispatch,
      useSelector,
      useStore,
      unstable__sideEffectsInRender,
    },
    serializeQueryArgs,
    context,
  })
  safeAssign(anyApi, { usePrefetch })
  safeAssign(context, { batch })

  return {
    injectEndpoint(endpointName, definition) {
      if (isQueryDefinition(definition)) {
        const {
          useQuery,
          useLazyQuery,
          useLazyQuerySubscription,
          useQueryState,
          useQuerySubscription,
        } = buildQueryHooks(endpointName)
        safeAssign(anyApi.endpoints[endpointName], {
          useQuery,
          useLazyQuery,
          useLazyQuerySubscription,
          useQueryState,
          useQuerySubscription,
        })
        ;(api as any)[`use${capitalize(endpointName)}Query`] = useQuery
        ;(api as any)[`useLazy${capitalize(endpointName)}Query`] =
          useLazyQuery
      } else if (isMutationDefinition(definition)) {
        const useMutation = buildMutationHook(endpointName)
        safeAssign(anyApi.endpoints[endpointName], {
          useMutation,
        })
        ;(api as any)[`use${capitalize(endpointName)}Mutation`] = useMutation
      }
    },
  }
},
