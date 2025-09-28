import promClient from 'prom-client';

export class PrometheusMetrics {
  private static instance: PrometheusMetrics;
  
  private constructor() {
    // Collect default metrics (CPU, memory, event loop lag, etc.)
    promClient.collectDefaultMetrics({
      gcDurationBuckets: [0.001, 0.01, 0.1, 1, 2, 5],
    });
  }

  public static getInstance(): PrometheusMetrics {
    if (!PrometheusMetrics.instance) {
      PrometheusMetrics.instance = new PrometheusMetrics();
    }
    return PrometheusMetrics.instance;
  }

  public getMetrics(): Promise<string> {
    return promClient.register.metrics();
  }

  public getContentType(): string {
    return promClient.register.contentType;
  }
}

export const prometheusMetrics = PrometheusMetrics.getInstance();