import { Resource } from '@opentelemetry/resources'
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions'
import { NodeTracerProvider } from '@opentelemetry/sdk-trace-node'
import { SimpleSpanProcessor } from '@opentelemetry/sdk-trace-base'


import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-grpc'

export function register() {
  
  
  const provider = new NodeTracerProvider({
    resource: new Resource({
      [SemanticResourceAttributes.SERVICE_NAME]: 'next-app',
    }),
  })

  provider.addSpanProcessor(new SimpleSpanProcessor(new OTLPTraceExporter({})))

  
  provider.register()
}
