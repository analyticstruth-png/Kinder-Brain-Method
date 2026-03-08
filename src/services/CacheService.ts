// src/services/CacheService.ts
import { subscriptionService } from './SubscriptionService';

export interface CacheItem {
  value: any;
  expiry: number;
}

class CacheService {
  private cache = new Map<string, CacheItem>();
  private defaultTTL = 5 * 60 * 1000; // 5 minutes

  set(key: string, value: any, ttl: number = this.defaultTTL): void {
    this.cache.set(key, {
      value,
      expiry: Date.now() + ttl
    });
  }

  get(key: string): any {
    const item = this.cache.get(key);
    if (!item) return null;
    
    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }
    
    return item.value;
  }

  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  // Cache subscription status for 2 minutes
  async getSubscriptionWithCache(userId: string): Promise<any> {
    const cacheKey = `subscription:${userId}`;
    const cached = this.get(cacheKey);
    
    if (cached) {
      console.log('📦 Cache hit for subscription:', userId);
      return cached;
    }
    
    console.log('🔄 Cache miss for subscription, fetching...', userId);
    const subscription = await subscriptionService.getCurrentSubscription();
    this.set(cacheKey, subscription, 2 * 60 * 1000);
    return subscription;
  }

  // Invalidate subscription cache when user updates their subscription
  invalidateSubscriptionCache(userId: string): void {
    this.delete(`subscription:${userId}`);
    console.log('🗑️ Invalidated subscription cache for:', userId);
  }
}

export const cacheService = new CacheService();
