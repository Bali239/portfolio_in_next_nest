import Image from 'next/image';
import { Globe, Mail } from 'lucide-react';
import type { IconType } from 'react-icons';
import { FaCodepen, FaLinkedinIn } from 'react-icons/fa';
import {
  SiBehance,
  SiDevdotto,
  SiDiscord,
  SiDribbble,
  SiFacebook,
  SiGithub,
  SiGitlab,
  SiInstagram,
  SiMedium,
  SiReddit,
  SiStackoverflow,
  SiTelegram,
  SiThreads,
  SiTiktok,
  SiTwitch,
  SiWhatsapp,
  SiX,
  SiYoutube,
} from 'react-icons/si';

export interface SocialIconPreset {
  key: string;
  label: string;
  Icon: IconType;
}

export const SOCIAL_ICON_PRESETS: SocialIconPreset[] = [
  { key: 'github', label: 'GitHub', Icon: SiGithub },
  { key: 'linkedin', label: 'LinkedIn', Icon: FaLinkedinIn },
  { key: 'whatsapp', label: 'WhatsApp', Icon: SiWhatsapp },
  { key: 'x', label: 'X / Twitter', Icon: SiX },
  { key: 'instagram', label: 'Instagram', Icon: SiInstagram },
  { key: 'facebook', label: 'Facebook', Icon: SiFacebook },
  { key: 'discord', label: 'Discord', Icon: SiDiscord },
  { key: 'youtube', label: 'YouTube', Icon: SiYoutube },
  { key: 'telegram', label: 'Telegram', Icon: SiTelegram },
  { key: 'tiktok', label: 'TikTok', Icon: SiTiktok },
  { key: 'threads', label: 'Threads', Icon: SiThreads },
  { key: 'reddit', label: 'Reddit', Icon: SiReddit },
  { key: 'medium', label: 'Medium', Icon: SiMedium },
  { key: 'devto', label: 'Dev.to', Icon: SiDevdotto },
  { key: 'stackoverflow', label: 'Stack Overflow', Icon: SiStackoverflow },
  { key: 'dribbble', label: 'Dribbble', Icon: SiDribbble },
  { key: 'behance', label: 'Behance', Icon: SiBehance },
  { key: 'gitlab', label: 'GitLab', Icon: SiGitlab },
  { key: 'codepen', label: 'CodePen', Icon: FaCodepen },
  { key: 'twitch', label: 'Twitch', Icon: SiTwitch },
  { key: 'email', label: 'Email', Icon: Mail as unknown as IconType },
  { key: 'website', label: 'Website', Icon: Globe as unknown as IconType },
];

const KEYWORD_MAP: Array<[RegExp, string]> = [
  [/github/, 'github'],
  [/linkedin/, 'linkedin'],
  [/whatsapp|wa\.me/, 'whatsapp'],
  [/\bx\b|twitter|x\.com/, 'x'],
  [/instagram/, 'instagram'],
  [/facebook|fb\.com/, 'facebook'],
  [/discord/, 'discord'],
  [/youtube|youtu\.be/, 'youtube'],
  [/telegram|t\.me/, 'telegram'],
  [/tiktok/, 'tiktok'],
  [/threads/, 'threads'],
  [/reddit/, 'reddit'],
  [/medium/, 'medium'],
  [/dev\.?to/, 'devto'],
  [/stackoverflow/, 'stackoverflow'],
  [/dribbble/, 'dribbble'],
  [/behance/, 'behance'],
  [/gitlab/, 'gitlab'],
  [/codepen/, 'codepen'],
  [/twitch/, 'twitch'],
  [/mail|email|mailto:/, 'email'],
];

function safeImageUrl(value?: string) {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' &&
      ['res.cloudinary.com', 'images.unsplash.com'].includes(parsed.hostname)
    ) {
      return trimmed;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function resolveSocialIconKey({
  icon,
  platform,
  label,
  url,
}: {
  icon?: string;
  platform?: string;
  label?: string;
  url?: string;
}): string {
  const candidates = [icon, platform, label, url]
    .filter(Boolean)
    .map((v) => v!.trim().toLowerCase());

  for (const candidate of candidates) {
    const exact = SOCIAL_ICON_PRESETS.find((preset) => preset.key === candidate);
    if (exact) return exact.key;
  }

  const combined = candidates.join(' ');
  for (const [pattern, key] of KEYWORD_MAP) {
    if (pattern.test(combined)) return key;
  }

  return 'website';
}

export function SocialIcon({
  icon,
  platform,
  label,
  url,
  size = 17,
  className = '',
}: {
  icon?: string;
  platform?: string;
  label?: string;
  url?: string;
  size?: number;
  className?: string;
}) {
  const uploadedUrl = safeImageUrl(icon);

  if (uploadedUrl) {
    return (
      <Image
        src={uploadedUrl}
        alt=""
        width={size}
        height={size}
        unoptimized
        className={`object-contain ${className}`}
      />
    );
  }

  const key = resolveSocialIconKey({ icon, platform, label, url });

  switch (key) {
    case 'github':
      return <SiGithub size={size} className={className} aria-hidden="true" />;
    case 'linkedin':
      return <FaLinkedinIn size={size} className={className} aria-hidden="true" />;
    case 'whatsapp':
      return <SiWhatsapp size={size} className={className} aria-hidden="true" />;
    case 'x':
      return <SiX size={size} className={className} aria-hidden="true" />;
    case 'instagram':
      return <SiInstagram size={size} className={className} aria-hidden="true" />;
    case 'facebook':
      return <SiFacebook size={size} className={className} aria-hidden="true" />;
    case 'discord':
      return <SiDiscord size={size} className={className} aria-hidden="true" />;
    case 'youtube':
      return <SiYoutube size={size} className={className} aria-hidden="true" />;
    case 'telegram':
      return <SiTelegram size={size} className={className} aria-hidden="true" />;
    case 'tiktok':
      return <SiTiktok size={size} className={className} aria-hidden="true" />;
    case 'threads':
      return <SiThreads size={size} className={className} aria-hidden="true" />;
    case 'reddit':
      return <SiReddit size={size} className={className} aria-hidden="true" />;
    case 'medium':
      return <SiMedium size={size} className={className} aria-hidden="true" />;
    case 'devto':
      return <SiDevdotto size={size} className={className} aria-hidden="true" />;
    case 'stackoverflow':
      return <SiStackoverflow size={size} className={className} aria-hidden="true" />;
    case 'dribbble':
      return <SiDribbble size={size} className={className} aria-hidden="true" />;
    case 'behance':
      return <SiBehance size={size} className={className} aria-hidden="true" />;
    case 'gitlab':
      return <SiGitlab size={size} className={className} aria-hidden="true" />;
    case 'codepen':
      return <FaCodepen size={size} className={className} aria-hidden="true" />;
    case 'twitch':
      return <SiTwitch size={size} className={className} aria-hidden="true" />;
    case 'email':
      return <Mail size={size} className={className} aria-hidden="true" />;
    default:
      return <Globe size={size} className={className} aria-hidden="true" />;
  }
}
