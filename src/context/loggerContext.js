export const createLoggerContext = (lanIp) => ({
  lanIp,
  logs: [],
  nextLogId: 1,
  uiState: {
    guideOpen: false,
    openLogIds: new Set(),
    newLogTimers: new Map(),
  },
  testState: {
    sending: false,
    message: "",
    status: "idle",
  },
});

export const addLogEntry = (context, payload) => {
  const entry = {
    ...payload,
    _logId: context.nextLogId++,
    _isNew: true,
  };

  context.logs.unshift(entry);
  if (context.logs.length > 50) {
    context.logs.length = 50;
  }

  const activeIds = new Set(context.logs.map((log) => log._logId));
  context.uiState.openLogIds = new Set(
    [...context.uiState.openLogIds].filter((id) => activeIds.has(id)),
  );

  for (const [logId, timerId] of context.uiState.newLogTimers) {
    if (!activeIds.has(logId)) {
      clearTimeout(timerId);
      context.uiState.newLogTimers.delete(logId);
    }
  }

  return entry;
};

export const setTestState = (context, nextState) => {
  context.testState = {
    ...context.testState,
    ...nextState,
  };
};

export const setGuideOpen = (context, open) => {
  context.uiState.guideOpen = open;
};

export const setLogOpen = (context, logId, open) => {
  if (!Number.isFinite(logId)) {
    return;
  }

  if (open) {
    context.uiState.openLogIds.add(logId);
  } else {
    context.uiState.openLogIds.delete(logId);
  }
};

export const scheduleNewLogAnimationEnd = (context, logId, onComplete) => {
  if (!Number.isFinite(logId)) {
    return;
  }

  const previousTimer = context.uiState.newLogTimers.get(logId);
  if (previousTimer) {
    clearTimeout(previousTimer);
  }

  const timerId = setTimeout(() => {
    const targetLog = context.logs.find((log) => log._logId === logId);
    if (targetLog) {
      targetLog._isNew = false;
      onComplete();
    }

    context.uiState.newLogTimers.delete(logId);
  }, 650);

  context.uiState.newLogTimers.set(logId, timerId);
};
