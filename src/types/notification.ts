export interface Notification {
  id: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  title?: string;
  content?: string;
  type?: string;
}