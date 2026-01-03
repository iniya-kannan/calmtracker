// AI Service Manager for CalmConnect
// Ensures all AI services work at all times with comprehensive fallback systems

import { AIFallbackMessages } from './ai-fallback-messages';
import { aiHealthMonitor } from './ai-health-monitor';

export interface AIServiceConfig {
  enabled: boolean;
  fallbackEnabled: boolean;
  timeoutMs: number;
  retryAttempts: number;
}

export interface AIServiceResult<T = string> {
  success: boolean;
  data: T | undefined;
  source: 'ai' | 'fallback' | 'cache';
  error?: string;
  timestamp: Date;
}

export type AIServiceName = 'counsellor-chat' | 'thought-journal-analysis' | 'cbt-exercise-guidance' | 'social-exposure-support' | 'mood-support' | 'daily-encouragement' | 'journey-insights' | 'cognitive-analysis';

export class AIServiceManager {
  private static instance: AIServiceManager;
  private serviceConfigs: Map<string, AIServiceConfig> = new Map();
  private cache: Map<string, { data: any; timestamp: Date; ttl: number }> = new Map();
  private healthStatus: Map<string, boolean> = new Map();

  private constructor() {
    this.initializeServiceConfigs();
  }

  public static getInstance(): AIServiceManager {
    if (!AIServiceManager.instance) {
      AIServiceManager.instance = new AIServiceManager();
    }
    return AIServiceManager.instance;
  }

  private initializeServiceConfigs(): void {
    // Initialize all AI service configurations
    const defaultConfig: AIServiceConfig = {
      enabled: true,
      fallbackEnabled: true,
      timeoutMs: 10000, // 10 seconds
      retryAttempts: 3
    };

    const services = [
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
      this.serviceConfigs.set(service, { ...defaultConfig });
      this.healthStatus.set(service, true);
    });
  }

  // Generic AI service wrapper with comprehensive error handling
  public async executeAIService<T>(
    serviceName: AIServiceName,
    aiFunction: () => Promise<T>,
    fallbackContext: string,
    cacheKey?: string,
    cacheTTL: number = 300000 // 5 minutes default
  ): Promise<AIServiceResult<T>> {
    const config = this.serviceConfigs.get(serviceName) || this.serviceConfigs.get('counsellor-chat')!;
    const startTime = Date.now();
    
    // Check cache first
    if (cacheKey) {
      const cached = this.getFromCache<T>(cacheKey);
      if (cached !== undefined) {
        const responseTime = Date.now() - startTime;
        aiHealthMonitor.recordServiceCall(serviceName as AIServiceName, responseTime, true, 'cache');
        
        return {
          success: true,
          data: cached,
          source: 'cache',
          timestamp: new Date()
        };
      }
    }

    // Try AI service with retries
    for (let attempt = 1; attempt <= config.retryAttempts; attempt++) {
      try {
        const result = await this.executeWithTimeout(aiFunction, config.timeoutMs);
        const responseTime = Date.now() - startTime;
        
        // Cache successful result
        if (cacheKey && result) {
          this.setCache(cacheKey, result, cacheTTL);
        }

        this.updateHealthStatus(serviceName, true);
        aiHealthMonitor.recordServiceCall(serviceName as AIServiceName, responseTime, true, 'ai');
        
        return {
          success: true,
          data: result,
          source: 'ai',
          timestamp: new Date()
        };
      } catch (error) {
        console.error(`AI service ${serviceName} attempt ${attempt} failed:`, error);
        
        if (attempt === config.retryAttempts) {
          const responseTime = Date.now() - startTime;
          this.updateHealthStatus(serviceName, false);
          aiHealthMonitor.recordServiceCall(serviceName as AIServiceName, responseTime, false, 'ai');
          
          // Return fallback if enabled
          if (config.fallbackEnabled) {
            const fallbackData = this.getFallbackData(fallbackContext);
            aiHealthMonitor.recordServiceCall(serviceName as AIServiceName, responseTime, true, 'fallback');
            
            return {
              success: true,
              data: fallbackData as T,
              source: 'fallback',
              error: `AI service failed after ${config.retryAttempts} attempts`,
              timestamp: new Date()
            };
          }
          
          throw error;
        }
        
        // Wait before retry (exponential backoff)
        await this.delay(Math.pow(2, attempt) * 1000);
      }
    }

    throw new Error(`AI service ${serviceName} failed after all retry attempts`);
  }

  // Timeout wrapper for AI functions
  private async executeWithTimeout<T>(fn: () => Promise<T>, timeoutMs: number): Promise<T> {
    return Promise.race([
      fn(),
      new Promise<never>((_, reject) => 
        setTimeout(() => reject(new Error('AI service timeout')), timeoutMs)
      )
    ]);
  }

  // Cache management
  private getFromCache<T>(key: string): T | undefined {
    const cached = this.cache.get(key);
    if (!cached) return undefined;
    
    if (Date.now() - cached.timestamp.getTime() > cached.ttl) {
      this.cache.delete(key);
      return undefined;
    }
    
    return cached.data as T;
  }

  private setCache<T>(key: string, data: T, ttl: number): void {
    this.cache.set(key, {
      data,
      timestamp: new Date(),
      ttl
    });
  }

  // Fallback data management
  private getFallbackData(context: string): unknown {
    return AIFallbackMessages.getFallbackMessage(context as any);
  }

  // Health monitoring
  private updateHealthStatus(serviceName: string, healthy: boolean): void {
    this.healthStatus.set(serviceName, healthy);
  }

  public getServiceHealth(serviceName: string): boolean {
    return this.healthStatus.get(serviceName) || false;
  }

  public getAllServiceHealth(): Record<string, boolean> {
    const health: Record<string, boolean> = {};
    this.healthStatus.forEach((status, service) => {
      health[service] = status;
    });
    return health;
  }

  // Service configuration management
  public updateServiceConfig(serviceName: string, config: Partial<AIServiceConfig>): void {
    const current = this.serviceConfigs.get(serviceName);
    if (current) {
      this.serviceConfigs.set(serviceName, { ...current, ...config });
    }
  }

  public getServiceConfig(serviceName: string): AIServiceConfig | undefined {
    return this.serviceConfigs.get(serviceName);
  }

  // Utility methods
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Cache cleanup
  public cleanupCache(): void {
    const now = Date.now();
    for (const [key, value] of Array.from(this.cache.entries())) {
      if (now - value.timestamp.getTime() > value.ttl) {
        this.cache.delete(key);
      }
    }
  }

  // Service status
  public getServiceStatus(): {
    totalServices: number;
    healthyServices: number;
    unhealthyServices: number;
    cacheSize: number;
  } {
    const totalServices = this.healthStatus.size;
    const healthyServices = Array.from(this.healthStatus.values()).filter(Boolean).length;
    const unhealthyServices = totalServices - healthyServices;
    const cacheSize = this.cache.size;

    return {
      totalServices,
      healthyServices,
      unhealthyServices,
      cacheSize
    };
  }

  // Emergency mode - disable AI services and use only fallbacks
  public enableEmergencyMode(): void {
    this.serviceConfigs.forEach((config, serviceName) => {
      this.serviceConfigs.set(serviceName, {
        ...config,
        enabled: false,
        fallbackEnabled: true
      });
    });
  }

  // Normal mode - re-enable AI services
  public disableEmergencyMode(): void {
    this.serviceConfigs.forEach((config, serviceName) => {
      this.serviceConfigs.set(serviceName, {
        ...config,
        enabled: true,
        fallbackEnabled: true
      });
    });
  }

  // Force refresh cache
  public clearCache(): void {
    this.cache.clear();
  }

  // Get cache statistics
  public getCacheStats(): {
    size: number;
    keys: string[];
    oldestEntry: Date | null;
    newestEntry: Date | null;
  } {
    if (this.cache.size === 0) {
      return {
        size: 0,
        keys: [],
        oldestEntry: null,
        newestEntry: null
      };
    }

    const timestamps = Array.from(this.cache.values()).map(entry => entry.timestamp);
    const keys = Array.from(this.cache.keys());

    return {
      size: this.cache.size,
      keys,
      oldestEntry: new Date(Math.min(...timestamps.map(t => t.getTime()))),
      newestEntry: new Date(Math.max(...timestamps.map(t => t.getTime())))
    };
  }
}

// Export singleton instance
export const aiServiceManager = AIServiceManager.getInstance();

// Auto-cleanup cache every 10 minutes
setInterval(() => {
  aiServiceManager.cleanupCache();
}, 10 * 60 * 1000);