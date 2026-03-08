// server/middleware/rateLimit.ts
import rateLimit from 'express-rate-limit'

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 requests per windowMs
  message: 'Too many authentication attempts, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
})

export const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 100, // Limit each IP to 100 requests per minute
  message: 'Too many API requests, please slow down.',
  standardHeaders: true,
  legacyPaths: false,
})

export const checkoutLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // Limit each IP to 5 checkout attempts per hour
  message: 'Too many checkout attempts, please contact support.',
  standardHeaders: true,
  legacyPaths: false,
})

export const webhookLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 10, // Limit webhook requests
  message: 'Too many webhook requests',
  standardHeaders: true,
  legacyPaths: false,
})
