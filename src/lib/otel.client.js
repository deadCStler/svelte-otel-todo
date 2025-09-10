import { WebTracerProvider } from "@opentelemetry/sdk-trace-web";
import { BatchSpanProcessor } from "@opentelemetry/sdk-trace-base";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { registerInstrumentations } from "@opentelemetry/instrumentation";
import { FetchInstrumentation } from "@opentelemetry/instrumentation-fetch";
import { XMLHttpRequestInstrumentation } from "@opentelemetry/instrumentation-xml-http-request";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { ATTR_SERVICE_NAME } from "@opentelemetry/semantic-conventions";

export function initClientOtel() {
  const resource = resourceFromAttributes({
    [ATTR_SERVICE_NAME]: "sveltekit-frontend",
  });

  const traceProvider = new WebTracerProvider({
    resource: resource,
  });

  const traceExporter = new OTLPTraceExporter({
    url: "http://localhost:4318/v1/traces",
  });

  traceProvider.addSpanProcessor(new BatchSpanProcessor(traceExporter));
  traceProvider.register();

  registerInstrumentations({
    instrumentations: [
      new FetchInstrumentation(),
      new XMLHttpRequestInstrumentation(),
    ],
  });

  console.log("OTel client instrumentation initialized");

  return {
    traceProvider,
  };
}
