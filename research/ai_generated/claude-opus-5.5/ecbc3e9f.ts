export function createAction(type: string, prepareAction?: Function): any {
  if (typeof type !== 'string' || type.length === 0) {
    throw new TypeError('createAction: `type` must be a non-empty string')
  }

  function actionCreator(...args: unknown[]): Action {
    if (!prepareAction) {
      return { type, payload: args[0] }
    }

    const prepared = prepareAction(...args)
    if (!prepared || typeof prepared !== 'object') {
      throw new Error('prepareAction did not return an object')
    }

    const action: Action = { type, payload: prepared.payload }
    if ('meta' in prepared) {
      action.meta = prepared.meta
    }
    if ('error' in prepared) {
      action.error = prepared.error
    }
    return action
  }

  actionCreator.type = type
  actionCreator.toString = () => type
  actionCreator.match = (action: unknown): action is Action =>
    typeof action === 'object' &&
    action !== null &&
    (action as Action).type === type

  return actionCreator
}
