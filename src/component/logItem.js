import { escapeHtml, formatValue } from "../common/formatters";

export const renderLogItem = ({ log, isOpen }) => {
  const type = log.type ?? "info";
  const serviceName = log.serviceName ?? "(no serviceName)";
  const deviceInfo = log.user?.deviceInfo ?? "(no deviceInfo)";
  const receivedAt = log.receivedAt ?? "";
  const { _logId, ...payloadForDisplay } = log;

  return `
    <article class="log-item${log._isNew ? " log-item-new" : ""}">
      <header class="log-header">
        <strong>${escapeHtml(serviceName)}</strong>
        <span class="badge">${escapeHtml(type)}</span>
      </header>
      <p class="meta">device: ${escapeHtml(deviceInfo)}</p>
      <p class="meta">receivedAt: ${escapeHtml(receivedAt)}</p>
      <details class="log-details" data-log-id="${_logId}" ${isOpen ? "open" : ""}>
        <summary>payload</summary>
        <pre>${escapeHtml(formatValue(payloadForDisplay))}</pre>
      </details>
    </article>
  `;
};
