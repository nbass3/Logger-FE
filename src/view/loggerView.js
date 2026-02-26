import { renderEndpointCard } from "../component/endpointCard";
import { renderLogItem } from "../component/logItem";

export const renderLoggerView = ({ app, endpointUrls, context }) => {
  const orderedLogs = [...context.logs].sort((a, b) => b._logId - a._logId);
  const logItems = orderedLogs
    .map((log) =>
      renderLogItem({
        log,
        isOpen: context.uiState.openLogIds.has(log._logId),
      }),
    )
    .join("");

  app.innerHTML = `
    <main class="container">
      <h1>Logger FE</h1>
      <p>POST /api/push 로 보낸 데이터가 즉시 표시됩니다.</p>
      ${renderEndpointCard({
        networkEndpointUrl: endpointUrls.networkEndpointUrl,
        endpointUrl: endpointUrls.endpointUrl,
        testState: context.testState,
        guideOpen: context.uiState.guideOpen,
      })}
      <section class="log-list">
        ${logItems || '<p class="empty">아직 수신된 로그가 없습니다.</p>'}
      </section>
    </main>
  `;
};
