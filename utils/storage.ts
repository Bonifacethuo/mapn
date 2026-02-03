
import { LinkStatus } from '../types';

const STORAGE_KEY_PREFIX = 'love_link_usage_';
const SENDER_INFO_PREFIX = 'love_link_sender_';

/**
 * Simulates a backend check for link expiration.
 */
export const getLinkStatus = (id: string): LinkStatus => {
  const data = localStorage.getItem(`${STORAGE_KEY_PREFIX}${id}`);
  const clickCount = data ? parseInt(data, 10) : 0;
  
  return {
    clickCount,
    isExpired: clickCount >= 3
  };
};

export const incrementLinkUsage = (id: string): void => {
  const { clickCount } = getLinkStatus(id);
  localStorage.setItem(`${STORAGE_KEY_PREFIX}${id}`, (clickCount + 1).toString());
};

/**
 * Stores sender information for simulated notifications.
 */
export const saveSenderInfo = (id: string, info: { email: string; name: string }): void => {
  localStorage.setItem(`${SENDER_INFO_PREFIX}${id}`, JSON.stringify(info));
};

export const getSenderInfo = (id: string): { email: string; name: string } | null => {
  const data = localStorage.getItem(`${SENDER_INFO_PREFIX}${id}`);
  return data ? JSON.parse(data) : null;
};
