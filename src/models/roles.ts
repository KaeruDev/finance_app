export const Roles = {
    ADMIN: 'admin',
    USER: 'user',
    GUEST: 'guest'
} as const;

export type Roles = typeof Roles[keyof typeof Roles];