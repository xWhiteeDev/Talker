export const ACCOUNT_CONFIG = {
    EMAIL: {
        MIN: 6,
        MAX: 254,
        REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    PASSWORD: {
        MIN: 8,
        MAX: 72,
        MAX_BYTES: 72
    },
    CODE: {
        MIN: 6,
        MAX: 6,
        REGEX: /^\d{6}$/
    },
    USERNAME: {
        MIN: 4,
        MAX: 10,
    }
} as const;