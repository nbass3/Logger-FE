import "./style.css";
import { getEndpointUrls } from "./common/endpoints";
import { buildTestPayload } from "./common/testPayload";
import {
  addLogEntry,
  createLoggerContext,
  scheduleNewLogAnimationEnd,
  setGuideOpen,
  setLogOpen,
  setTestState,
} from "./context/loggerContext";
import { renderLoggerView } from "./view/loggerView";

const app = document.querySelector("#app");

if (app) {
  const lanIp = typeof __LAN_IP__ === "string" ? __LAN_IP__ : "";
  const context = createLoggerContext(lanIp);

  const sendTestPush = async () => {
    if (context.testState.sending) {
      return;
    }

    const { endpointUrl } = getEndpointUrls(context.lanIp);
    setTestState(context, {
      sending: true,
      status: "pending",
      message: "테스트 요청 전송 중...",
    });
    render();

    try {
      const response = await fetch(endpointUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(buildTestPayload()),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setTestState(context, {
        sending: false,
        status: "success",
        message: "테스트 요청을 전송했습니다.",
      });
      render();
    } catch (error) {
      setTestState(context, {
        sending: false,
        status: "error",
        message: `전송 실패: ${error instanceof Error ? error.message : "unknown error"}`,
      });
      render();
    }
  };

  const render = () => {
    const endpointUrls = getEndpointUrls(context.lanIp);
    renderLoggerView({ app, endpointUrls, context });

    const endpointGuide = app.querySelector("#endpoint-guide");
    if (endpointGuide instanceof HTMLDetailsElement) {
      endpointGuide.addEventListener("toggle", () => {
        setGuideOpen(context, endpointGuide.open);
      });
    }

    const logDetails = app.querySelectorAll(".log-details");
    for (const detail of logDetails) {
      if (!(detail instanceof HTMLDetailsElement)) {
        continue;
      }

      detail.addEventListener("toggle", () => {
        const logId = Number(detail.dataset.logId);
        setLogOpen(context, logId, detail.open);
      });
    }
  };

  render();

  app.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.id === "test-push-btn") {
      void sendTestPush();
    }
  });

  if (import.meta.hot) {
    import.meta.hot.on("logger:entry", (payload) => {
      const entry = addLogEntry(context, payload);
      scheduleNewLogAnimationEnd(context, entry._logId, render);
      render();
    });
  }
}
