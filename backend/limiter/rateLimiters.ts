import rateLimit from 'express-rate-limit';

const emailFromBody = (body: unknown): string => String((body as {email?: unknown} | undefined)?.email ?? '').trim().toLowerCase();

const accountEmailFromBody = (body: unknown): string => emailFromBody((body as {account?: unknown} | undefined)?.account);

export const resendCodeEmailLimiter = rateLimit({
  windowMs: 60_000,
  limit: 1,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => emailFromBody(req.body),
  message: {success: false, message: 'Try again later'},
});

export const resendCodeIpLimiter = rateLimit({
  windowMs: 15 * 60_000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {success: false, message: 'Try again later'},
});

export const signInIpLimiter = rateLimit({
  windowMs: 15 * 60_000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {success: false, message: 'Too many attempts, try again later'},
});

export const signInEmailLimiter = rateLimit({
  windowMs: 15 * 60_000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => emailFromBody(req.body),
  message: {success: false, message: 'Too many attempts, try again later'},
});

export const signUpIpLimiter = rateLimit({
  windowMs: 60 * 60_000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {success: false, message: 'Too many attempts, try again later'},
});

export const signUpEmailLimiter = rateLimit({
  windowMs: 60 * 60_000,
  limit: 3,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => accountEmailFromBody(req.body),
  message: {success: false, message: 'Too many attempts, try again later'},
});
