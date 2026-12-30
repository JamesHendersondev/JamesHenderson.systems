import { logger } from '@acme/utils';
import { getTelegramConfig, type TelegramEnv } from '../config/notifications';

export interface ContactNotificationPayload {
  readonly identifier: string;
  readonly returnAddress: string;
  readonly encryptedPayload: string;
  readonly ipAddressHash: string;
  readonly submissionId: string;
  readonly timestamp: string;
  readonly correlationId?: string;
}

const escapeMarkdown = (text: string): string => {
  return text.replace(/([_*[\]()~`>#+\-=|{}.!])/g, '\\$1');
};

export const dispatchTelegramNotification = async (
  payload: ContactNotificationPayload,
  env?: TelegramEnv,
): Promise<boolean> => {
  const { botToken, chatId } = getTelegramConfig(env);

  if (!botToken || !chatId) {
    return false;
  }

  const messageText = [
    '*NEW CONTACT INQUIRY RECEIVED*',
    '',
    `*Identifier:* ${escapeMarkdown(payload.identifier)}`,
    `*Return Address:* ${escapeMarkdown(payload.returnAddress)}`,
    `*Submission ID:* \`${payload.submissionId}\``,
    `*Subnet Hash:* \`${payload.ipAddressHash.slice(0, 16)}...\``,
    `*Timestamp:* ${payload.timestamp}`,
    '',
    '*Message:*',
    `\`\`\`\n${payload.encryptedPayload.slice(0, 1000)}\n\`\`\``,
  ].join('\n');

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: messageText,
        parse_mode: 'Markdown',
      }),
    });

    if (!response.ok) {
      logger.error(
        {
          correlationId: payload.correlationId,
          submissionId: payload.submissionId,
          status: response.status,
        },
        '[TELEGRAM_DISPATCH_FAILED] Telegram Bot API returned non-2xx status',
      );
      return false;
    }

    return true;
  } catch (err) {
    logger.error(
      {
        correlationId: payload.correlationId,
        submissionId: payload.submissionId,
        err,
      },
      '[TELEGRAM_DISPATCH_ERROR] Network exception sending Telegram notification',
    );
    return false;
  }
};
