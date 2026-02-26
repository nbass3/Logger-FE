export const buildTestPayload = () => ({
  serviceName: "Credit wallet",
  user: {
    deviceInfo: navigator.userAgent,
  },
  type: "debug",
  request: {
    from: "Logger FE test button",
  },
  response: {
    ok: true,
  },
  data: {
    note: "manual test payload",
    createdAt: new Date().toISOString(),
  },
});
