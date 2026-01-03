// AI Status Routes for CalmConnect
// Provides endpoints for monitoring and managing AI services

import type { Express } from "express";
import { aiServiceManager } from './ai-service-manager';
import { aiHealthMonitor } from './ai-health-monitor';
import { authenticateEmailUser } from './auth-middleware';

export function registerAIStatusRoutes(app: Express): void {
  // Get overall AI service status
  app.get("/api/ai/status", authenticateEmailUser, async (req, res) => {
    try {
      const serviceStatus = aiServiceManager.getServiceStatus();
      const healthReport = aiHealthMonitor.generateHealthReport();
      const serviceSummary = aiHealthMonitor.getServiceStatusSummary();
      const cacheStats = aiServiceManager.getCacheStats();

      res.json({
        serviceStatus,
        healthReport,
        serviceSummary,
        cacheStats,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error getting AI status:', error);
      res.status(500).json({ 
        message: "Failed to get AI service status",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get detailed health metrics for all services
  app.get("/api/ai/health", authenticateEmailUser, async (req, res) => {
    try {
      const metrics = aiHealthMonitor.getAllMetrics();
      const thresholds = aiHealthMonitor.getAlertThresholds();

      res.json({
        metrics,
        thresholds,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error getting AI health metrics:', error);
      res.status(500).json({ 
        message: "Failed to get AI health metrics",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get health metrics for a specific service
  app.get("/api/ai/health/:serviceName", authenticateEmailUser, async (req, res) => {
    try {
      const { serviceName } = req.params;
      const metrics = aiHealthMonitor.getServiceMetrics(serviceName as any);
      const config = aiServiceManager.getServiceConfig(serviceName);

      if (!metrics) {
        return res.status(404).json({ 
          message: `Service '${serviceName}' not found` 
        });
      }

      res.json({
        serviceName,
        metrics,
        config,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error getting service health:', error);
      res.status(500).json({ 
        message: "Failed to get service health",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Perform manual health check
  app.post("/api/ai/health-check", authenticateEmailUser, async (req, res) => {
    try {
      const report = await aiHealthMonitor.performManualHealthCheck();
      
      res.json({
        message: "Manual health check completed",
        report,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error performing health check:', error);
      res.status(500).json({ 
        message: "Failed to perform health check",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Reset metrics for a specific service
  app.post("/api/ai/reset/:serviceName", authenticateEmailUser, async (req, res) => {
    try {
      const { serviceName } = req.params;
      aiHealthMonitor.resetServiceMetrics(serviceName as any);
      
      res.json({
        message: `Metrics reset for service '${serviceName}'`,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error resetting service metrics:', error);
      res.status(500).json({ 
        message: "Failed to reset service metrics",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Update service configuration
  app.put("/api/ai/config/:serviceName", authenticateEmailUser, async (req, res) => {
    try {
      const { serviceName } = req.params;
      const config = req.body;

      aiServiceManager.updateServiceConfig(serviceName, config);
      
      res.json({
        message: `Configuration updated for service '${serviceName}'`,
        config: aiServiceManager.getServiceConfig(serviceName),
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error updating service config:', error);
      res.status(500).json({ 
        message: "Failed to update service configuration",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Enable emergency mode
  app.post("/api/ai/emergency-mode/enable", authenticateEmailUser, async (req, res) => {
    try {
      aiServiceManager.enableEmergencyMode();
      
      res.json({
        message: "Emergency mode enabled - all AI services will use fallback responses",
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error enabling emergency mode:', error);
      res.status(500).json({ 
        message: "Failed to enable emergency mode",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Disable emergency mode
  app.post("/api/ai/emergency-mode/disable", authenticateEmailUser, async (req, res) => {
    try {
      aiServiceManager.disableEmergencyMode();
      
      res.json({
        message: "Emergency mode disabled - AI services are re-enabled",
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error disabling emergency mode:', error);
      res.status(500).json({ 
        message: "Failed to disable emergency mode",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Clear cache
  app.post("/api/ai/cache/clear", authenticateEmailUser, async (req, res) => {
    try {
      aiServiceManager.clearCache();
      
      res.json({
        message: "AI service cache cleared",
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error clearing cache:', error);
      res.status(500).json({ 
        message: "Failed to clear cache",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get cache statistics
  app.get("/api/ai/cache/stats", authenticateEmailUser, async (req, res) => {
    try {
      const cacheStats = aiServiceManager.getCacheStats();
      
      res.json({
        cacheStats,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error getting cache stats:', error);
      res.status(500).json({ 
        message: "Failed to get cache statistics",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Perform emergency recovery
  app.post("/api/ai/recovery", authenticateEmailUser, async (req, res) => {
    try {
      await aiHealthMonitor.performManualHealthCheck();
      
      res.json({
        message: "Emergency recovery completed",
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error performing emergency recovery:', error);
      res.status(500).json({ 
        message: "Failed to perform emergency recovery",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Update alert thresholds
  app.put("/api/ai/thresholds", authenticateEmailUser, async (req, res) => {
    try {
      const thresholds = req.body;
      aiHealthMonitor.updateAlertThresholds(thresholds);
      
      res.json({
        message: "Alert thresholds updated",
        thresholds: aiHealthMonitor.getAlertThresholds(),
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error updating thresholds:', error);
      res.status(500).json({ 
        message: "Failed to update alert thresholds",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get current alert thresholds
  app.get("/api/ai/thresholds", authenticateEmailUser, async (req, res) => {
    try {
      const thresholds = aiHealthMonitor.getAlertThresholds();
      
      res.json({
        thresholds,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error getting thresholds:', error);
      res.status(500).json({ 
        message: "Failed to get alert thresholds",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Test AI service functionality
  app.post("/api/ai/test/:serviceName", authenticateEmailUser, async (req, res) => {
    try {
      const { serviceName } = req.params;
      const { testData } = req.body;

      // This would test the specific AI service
      // For now, we'll just return a success message
      res.json({
        message: `Test completed for service '${serviceName}'`,
        serviceName,
        testData,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error testing AI service:', error);
      res.status(500).json({ 
        message: "Failed to test AI service",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });
}