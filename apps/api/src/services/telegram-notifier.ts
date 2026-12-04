import { getTelegramConfig } from '../config/notifications';

export interface ContactNotificationPayload {
  readonly identifier: string;
  readonly returnAddress: string;
  readonly encryptedPayload: string;
  readonly ipAddressHash: string;
  readonly submissionId: string;
  readonly timestamp: string;
}

const escapeMarkdown = (text: string): string => {
  return text.replace(/([_*[\]()~`>#+\-=|{}.!])/g, '\\$1');
};

export const dispatchTelegramNotification = async (
  payload: ContactNotificationPayload,
  env?: Record<string, string | undefined>,
): Promise<boolean> => {
  const { botToken, chatId } = getTelegramConfig(env);

  if (!botToken || !chatId) {
    return false;
  }

  const messageText = [
    '🛰️ *NEW CONTACT HANDSHAKE SECURED*',
    '',
    `*Identifier:* ${escapeMarkdown(payload.identifier)}`,
    `*Return Address:* ${escapeMarkdown(payload.returnAddress)}`,
    `*Submission ID:* \`${payload.submissionId}\``,
    `*IP Hash:* \`${payload.ipAddressHash.slice(0, 16)}...\``,
    `*Timestamp:* ${payload.timestamp}`,
    '',
    '*Mission Briefing:*',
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

    return response.ok;
  } catch {
    return false;
  }
};
