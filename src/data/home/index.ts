import type { Lang } from '@/i18n/utils';
import { en } from './en';
import { es, type HomeContent } from './es';

const content: Record<Lang, HomeContent> = { en, es };

export const getHomeContent = (lang: Lang): HomeContent => content[lang];
export type { HomeContent };

export const LINKEDIN_URL = 'https://linkedin.com/in/morenodev';
export const STATUSLINE_URL = 'https://github.com/cmorenogit/claude-statusline';
