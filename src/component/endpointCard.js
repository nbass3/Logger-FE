import { escapeHtml } from "../common/formatters";

export const renderEndpointCard = ({
  networkEndpointUrl,
  endpointUrl,
  testState,
  guideOpen,
}) => {
  const requestExample = `{
  "serviceName": "Credit wallet",
  "user": { "deviceInfo": "iPhone 15 Pro" },
  "type": "network",
  "request": { "path": "/wallet", "method": "POST" },
  "response": { "status": 200 },
  "data": { "message": "sample log" }
}`;

  const curlExample = `curl -X POST "${endpointUrl}" \\
  -H "Content-Type: application/json" \\
  -d '${requestExample}'`;

  const testStatusClass =
    testState.status === "success"
      ? "test-status success"
      : testState.status === "error"
        ? "test-status error"
        : "test-status";

  return `
    <section class="endpoint-card">
      <p class="endpoint-label">같은 네트워크의 다른 기기에서 호출할 URL</p>
      <code class="endpoint-url">${escapeHtml(networkEndpointUrl)}</code>
      <p class="meta">현재 브라우저 기준 URL: ${escapeHtml(endpointUrl)}</p>
      <details id="endpoint-guide" class="endpoint-guide" ${guideOpen ? "open" : ""}>
        <summary>전송 가이드 보기</summary>
        <div class="guide-body">
          <p class="guide-label">요청 JSON 예시</p>
          <pre class="guide-code">${escapeHtml(requestExample)}</pre>
          <p class="guide-label">curl 예시</p>
          <pre class="guide-code">${escapeHtml(curlExample)}</pre>
          <div class="test-controls">
            <button id="test-push-btn" class="test-button" ${testState.sending ? "disabled" : ""}>
              ${testState.sending ? "전송 중..." : "/api/push 테스트 전송"}
            </button>
            <p class="${testStatusClass}">${escapeHtml(testState.message)}</p>
          </div>
        </div>
      </details>
    </section>
  `;
};
