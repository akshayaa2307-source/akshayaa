import { createClient } from 'redis';
import { logger } from '../utils/logger';
import { env } from '../config/env';

export class RedisService {
  private client: any;
  private isConnected = false;
  private mockStore: Map<string, string> = new Map();

  constructor() {
    this.init();
  }

  private async init() {
    try {
      this.client = createClient({ url: env.REDIS_URL });
      
      this.client.on('error', (err: any) => {
        logger.error('Redis client error: ' + err.message);
        this.isConnected = false;
      });

      await this.client.connect();
      logger.info('Connected to Redis server.');
      this.isConnected = true;
    } catch (error) {
      logger.warn('Redis connection failed. Using high-performance local memory fallback.');
      this.isConnected = false;
    }
  }

  async get(key: string): Promise<string | null> {
    if (this.isConnected) {
      return this.client.get(key);
    }
    return this.mockStore.get(key) || null;
  }

  async set(key: string, value: string, expiryInSeconds?: number): Promise<void> {
    if (this.isConnected) {
      if (expiryInSeconds) {
        await this.client.set(key, value, { EX: expiryInSeconds });
      } else {
        await this.client.set(key, value);
      }
      return;
    }
    this.mockStore.set(key, value);
    if (expiryInSeconds) {
      setTimeout(() => {
        this.mockStore.delete(key);
      }, expiryInSeconds * 1000);
    }
  }

  async del(key: string): Promise<void> {
    if (this.isConnected) {
      await this.client.del(key);
      return;
    }
    this.mockStore.delete(key);
  }
}

export const redisService = new RedisService();
