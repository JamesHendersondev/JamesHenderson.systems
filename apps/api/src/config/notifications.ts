export interface TelegramEnv {
  readonly TELEGRAM_BOT_TOKEN?: string;
  readonly TELEGRAM_CHAT_ID?: string;
  readonly [key: string]: string | undefined;
}

export interface TelegramConfig {
  readonly botToken?: string;
  readonly chatId?: string;
}

export const getTelegramConfig = (env?: Record<string, string | undefined>): TelegramConfig => {
  const botToken = env?.TELEGRAM_BOT_TOKEN ?? process.env.TELEGRAM_BOT_TOKEN;
  const chatId = env?.TELEGRAM_CHAT_ID ?? process.env.TELEGRAM_CHAT_ID;

  return {
    ...(botToken !== undefined && { botToken }),
    ...(chatId !== undefined && { chatId }),
  };
};
