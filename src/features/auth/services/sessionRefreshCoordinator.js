// Coalesce simultaneous session checks and ignore responses invalidated by a mutation
// or provider cleanup. This manages client requests, not server authentication.
export function createSessionRefreshCoordinator(readSession) {
  let generation = 0;
  let pending = null;

  function invalidate() {
    generation += 1;
    pending = null;
  }

  function refresh(onSession) {
    if (pending) return pending.promise;
    const request = { generation, promise: null };
    pending = request;
    request.promise = Promise.resolve()
      .then(readSession)
      .catch(() => ({ status: "unavailable" }))
      .then(next => {
        if (generation === request.generation) onSession(next);
      })
      .finally(() => {
        if (pending === request) pending = null;
      });
    return request.promise;
  }

  return { refresh, invalidate };
}
