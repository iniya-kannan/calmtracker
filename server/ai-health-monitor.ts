// AI Health Monitor for CalmConnect
// Monitors and manages the health of all AI services

import { aiServiceManager, AIServiceName } from './ai-service-manager';

export interface AIHealthMetrics {
  serviceName: AIServiceName;
  isHealthy: boolean;
  lastCheck: Date;
  responseTime: number;
  errorCount: number;
  successRate: number;
  fallbackUsage: number;
  cacheHitRate: number;
}

export interface AIHealthReport {
  overallHealth: 'excellent' | 'good' | 'fair' | 'poor' | 'critical';
  healthyServices: number;
  totalServices: number;
  averageResponseTime: number;
  totalErrors: number;
  totalFallbacks: number;
  cacheEfficiency: number;
  recommendations: string[];
  timestamp: Date;
}

export class AIHealthMonitor {
  private static instance: AIHealthMonitor;
  private metrics: Map<AIServiceName, AIHealthMetrics> = new Map();
  private healthCheckInterval: NodeJS.Timeout | null = null;
  private alertThresholds = {
    responseTime: 5000, // 5 seconds
    errorRate: 0.1, // 10%
    fallbackRate: 0.2, // 20%
    cacheHitRate: 0.3 // 30%
  };

  private constructor() {
    this.initializeMetrics();
    this.startHealthMonitoring();
  }

  public static getInstance(): AIHealthMonitor {
    if (!AIHealthMonitor.instance) {
      AIHealthMonitor.instance = new AIHealthMonitor();
    }
    return AIHealthMonitor.instance;
  }

  private initializeMetrics(): void {
    const services: AIServiceName[] = [
      'counsellor-chat',
      'thought-journal-analysis',
      'cbt-exercise-guidance',
      'social-exposure-support',
      'mood-support',
      'daily-encouragement',
      'journey-insights',
      'cognitive-analysis'
    ];

    services.forEach(service => {
      this.metrics.set(service, {
        serviceName: service,
        isHealthy: true,
        lastCheck: new Date(),
        responseTime: 0,
        errorCount: 0,
        successRate: 1.0,
        fallbackUsage: 0,
        cacheHitRate: 0
      });
    });
  }

  // Record service performance metrics
  public recordServiceCall(
    serviceName: AIServiceName,
    responseTime: number,
    success: boolean,
    source: 'ai' | 'fallback' | 'cache'
  ): void {
    const metric = this.metrics.get(serviceName);
    if (!metric) return;

    // Update response time (rolling average)
    metric.responseTime = (metric.responseTime + responseTime) / 2;
    metric.lastCheck = new Date();

    if (success) {
      metric.successRate = Math.min(1.0, metric.successRate + 0.01);
    } else {
      metric.errorCount++;
      metric.successRate = Math.max(0.0, metric.successRate - 0.05);
    }

    // Update fallback usage
    if (source === 'fallback') {
      metric.fallbackUsage++;
    }

    // Update cache hit rate
    if (source === 'cache') {
      metric.cacheHitRate = Math.min(1.0, metric.cacheHitRate + 0.01);
    } else {
      metric.cacheHitRate = Math.max(0.0, metric.cacheHitRate - 0.005);
    }

    // Update health status
    metric.isHealthy = this.evaluateServiceHealth(metric);
  }

  private evaluateServiceHealth(metric: AIHealthMetrics): boolean {
    return (
      metric.responseTime < this.alertThresholds.responseTime &&
      metric.successRate > (1 - this.alertThresholds.errorRate) &&
      metric.fallbackUsage < 10 // Allow some fallbacks
    );
  }

  // Get health metrics for a specific service
  public getServiceMetrics(serviceName: AIServiceName): AIHealthMetrics | undefined {
    return this.metrics.get(serviceName);
  }

  // Get all service metrics
  public getAllMetrics(): AIHealthMetrics[] {
    return Array.from(this.metrics.values());
  }

  // Generate comprehensive health report
  public generateHealthReport(): AIHealthReport {
    const metrics = this.getAllMetrics();
    const healthyServices = metrics.filter(m => m.isHealthy).length;
    const totalServices = metrics.length;
    
    const averageResponseTime = metrics.reduce((sum, m) => sum + m.responseTime, 0) / totalServices;
    const totalErrors = metrics.reduce((sum, m) => sum + m.errorCount, 0);
    const totalFallbacks = metrics.reduce((sum, m) => sum + m.fallbackUsage, 0);
    const cacheEfficiency = metrics.reduce((sum, m) => sum + m.cacheHitRate, 0) / totalServices;

    // Determine overall health
    let overallHealth: AIHealthReport['overallHealth'] = 'excellent';
    if (healthyServices / totalServices < 0.5) {
      overallHealth = 'critical';
    } else if (healthyServices / totalServices < 0.7) {
      overallHealth = 'poor';
    } else if (healthyServices / totalServices < 0.85) {
      overallHealth = 'fair';
    } else if (healthyServices / totalServices < 0.95) {
      overallHealth = 'good';
    }

    // Generate recommendations
    const recommendations: string[] = [];
    
    if (averageResponseTime > this.alertThresholds.responseTime) {
      recommendations.push('Consider optimizing AI service response times');
    }
    
    if (totalErrors > totalServices * 2) {
      recommendations.push('High error rate detected - review AI service configurations');
    }
    
    if (totalFallbacks > totalServices * 3) {
      recommendations.push('High fallback usage - AI services may need attention');
    }
    
    if (cacheEfficiency < this.alertThresholds.cacheHitRate) {
      recommendations.push('Low cache efficiency - consider adjusting cache strategies');
    }

    if (overallHealth === 'critical') {
      recommendations.push('CRITICAL: Enable emergency mode to ensure service availability');
    }

    return {
      overallHealth,
      healthyServices,
      totalServices,
      averageResponseTime,
      totalErrors,
      totalFallbacks,
      cacheEfficiency,
      recommendations,
      timestamp: new Date()
    };
  }

  // Start automatic health monitoring
  private startHealthMonitoring(): void {
    this.healthCheckInterval = setInterval(() => {
      this.performHealthCheck();
    }, 5 * 60 * 1000); // Check every 5 minutes
  }

  private performHealthCheck(): void {
    const report = this.generateHealthReport();
    
    // Log health status
    console.log(`AI Health Check - ${report.overallHealth.toUpperCase()}: ${report.healthyServices}/${report.totalServices} services healthy`);
    
    // Take action based on health status
    if (report.overallHealth === 'critical') {
      this.handleCriticalHealth();
    } else if (report.overallHealth === 'poor') {
      this.handlePoorHealth();
    }
    
    // Log recommendations
    if (report.recommendations.length > 0) {
      console.log('AI Health Recommendations:', report.recommendations);
    }
  }

  private handleCriticalHealth(): void {
    console.warn('CRITICAL: AI services health is critical - enabling emergency mode');
    aiServiceManager.enableEmergencyMode();
    
    // Send alert (could be integrated with monitoring services)
    this.sendHealthAlert('CRITICAL', 'AI services are in critical condition - emergency mode enabled');
  }

  private handlePoorHealth(): void {
    console.warn('POOR: AI services health is poor - monitoring closely');
    this.sendHealthAlert('WARNING', 'AI services health is poor - monitoring required');
  }

  private sendHealthAlert(level: string, message: string): void {
    // This could integrate with external monitoring services like:
    // - Google Cloud Monitoring
    // - Sentry
    // - Custom alerting system
    console.error(`AI HEALTH ALERT [${level}]: ${message}`);
  }

  // Manual health check
  public async performManualHealthCheck(): Promise<AIHealthReport> {
    console.log('Performing manual AI health check...');
    this.performHealthCheck();
    return this.generateHealthReport();
  }

  // Reset metrics for a service
  public resetServiceMetrics(serviceName: AIServiceName): void {
    const metric = this.metrics.get(serviceName);
    if (metric) {
      metric.errorCount = 0;
      metric.fallbackUsage = 0;
      metric.successRate = 1.0;
      metric.responseTime = 0;
      metric.isHealthy = true;
    }
  }

  // Update alert thresholds
  public updateAlertThresholds(thresholds: Partial<typeof this.alertThresholds>): void {
    this.alertThresholds = { ...this.alertThresholds, ...thresholds };
  }

  // Get current alert thresholds
  public getAlertThresholds(): typeof this.alertThresholds {
    return { ...this.alertThresholds };
  }

  // Stop health monitoring
  public stopHealthMonitoring(): void {
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval);
      this.healthCheckInterval = null;
    }
  }

  // Get service status summary
  public getServiceStatusSummary(): {
    healthy: string[];
    unhealthy: string[];
    degraded: string[];
  } {
    const healthy: string[] = [];
    const unhealthy: string[] = [];
    const degraded: string[] = [];

    this.metrics.forEach((metric, serviceName) => {
      if (metric.isHealthy && metric.successRate > 0.95) {
        healthy.push(serviceName);
      } else if (!metric.isHealthy || metric.successRate < 0.7) {
        unhealthy.push(serviceName);
      } else {
        degraded.push(serviceName);
      }
    });

    return { healthy, unhealthy, degraded };
  }

  // Emergency recovery
  public async performEmergencyRecovery(): Promise<void> {
    console.log('Performing emergency AI service recovery...');
    
    // Clear cache to force fresh AI calls
    aiServiceManager.clearCache();
    
    // Reset all metrics
    this.metrics.forEach((metric, serviceName) => {
      this.resetServiceMetrics(serviceName);
    });
    
    // Disable emergency mode to allow AI services to recover
    aiServiceManager.disableEmergencyMode();
    
    console.log('Emergency recovery completed - monitoring AI services...');
  }
}

// Export singleton instance
export const aiHealthMonitor = AIHealthMonitor.getInstance();

// Auto-cleanup on process exit
process.on('SIGINT', () => {
  aiHealthMonitor.stopHealthMonitoring();
  process.exit(0);
});

process.on('SIGTERM', () => {
  aiHealthMonitor.stopHealthMonitoring();
  process.exit(0);
});