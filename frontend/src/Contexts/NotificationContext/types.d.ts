type TNotificationType = 'success' | 'warn' | 'failed';
export interface Notification {
    type: TNotificationType;
    message: string;
}