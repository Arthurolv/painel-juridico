export function ok(data, meta = null) {
  return {
    success: true,
    data,
    meta,
    error: null
  };
}

export function fail(message, status = 500, details = null) {
  return {
    success: false,
    data: null,
    meta: null,
    error: {
      status,
      message,
      details
    }
  };
}
