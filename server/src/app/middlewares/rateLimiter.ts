import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 10000;

// Periodically remove expired buckets so the map cannot grow without limit.
setInterval(() => {
  const now = Date.now();
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}, 60 * 1000).unref();

type RateLimitOptions = {
  windowMs: number;
  max: number;
  message?: string;
};

export const rateLimit =
  ({ windowMs, max, message }: RateLimitOptions) =>
  (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    let bucket = buckets.get(key);

    if (!bucket || bucket.resetAt <= now) {
      if (buckets.size >= MAX_BUCKETS) {
        const oldestKey = buckets.keys().next().value;
        if (oldestKey) buckets.delete(oldestKey);
      }
      bucket = { count: 0, resetAt: now + windowMs };
      buckets.set(key, bucket);
    }

    bucket.count += 1;

    if (bucket.count > max) {
      res.status(httpStatus.TOO_MANY_REQUESTS).json({
        success: false,
        message: message || 'Too many requests. Please try again later.',
        errorMessages: [
          {
            path: '',
            message: message || 'Too many requests. Please try again later.',
          },
        ],
      });
      return;
    }

    return next();
  };
