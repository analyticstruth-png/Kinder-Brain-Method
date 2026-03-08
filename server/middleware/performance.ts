// server/middleware/performance.ts
import { Request, Response, NextFunction } from 'express';

export const performanceMonitor = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  
  // Monitor response time
  res.on('finish', () => {
    const duration = Date.now() - start;
    const { method, url } = req;
    const { statusCode } = res;
    
    console.log(`🚀 ${method} ${url} ${statusCode} - ${duration}ms`);
    
    // Log slow requests
    if (duration > 1000) {
      console.warn(`🐌 SLOW REQUEST: ${method} ${url} took ${duration}ms`);
    }
    
    // Log very fast requests (cached)
    if (duration < 10) {
      console.log(`⚡ FAST REQUEST (likely cached): ${method} ${url}`);
    }
  });
  
  next();
};

export const databasePerformance = {
  queryCount: 0,
  startTime: Date.now(),
  
  incrementQuery() {
    this.queryCount++;
  },
  
  getQueriesPerSecond(): number {
    const elapsedSeconds = (Date.now() - this.startTime) / 1000;
    return this.queryCount / elapsedSeconds;
  },
  
  reset() {
    this.queryCount = 0;
    this.startTime = Date.now();
  }
};
