import type {
  AchievementContent,
  CertificateContent,
  EducationContent,
  ExperienceContent,
  PortfolioContent,
  ProfileContent,
} from '@/lib/api/portfolio-content';

export function hasText(value?: string | null): value is string {
  return Boolean(value?.trim());
}

export function hasBiography(profile?: ProfileContent) {
  return hasText(profile?.biography) || hasText(profile?.aboutContent);
}

export function biographyText(profile?: ProfileContent) {
  return profile?.biography?.trim() || profile?.aboutContent?.trim() || '';
}

export function hasExpertise(content: PortfolioContent) {
  return content.skills.some((skill) => hasText(skill.name)) || content.services.some((service) => hasText(service.title));
}

export function hasJourney(content: PortfolioContent) {
  return content.experience.some((item) => hasText(item.position) || hasText(item.company))
    || content.education.some((item) => hasText(item.degree) || hasText(item.institution));
}

export function hasRecognition(content: PortfolioContent) {
  return content.certificates.some((item) => hasText(item.title))
    || content.achievements.some((item) => hasText(item.title));
}

export function hasTestimonials(content: PortfolioContent) {
  return content.testimonials.some((item) => hasText(item.content));
}

export function hasSocialLinks(content: PortfolioContent) {
  return content.socialLinks.some((item) => hasText(item.url) && (hasText(item.label) || hasText(item.platform)));
}

export function splitParagraphs(value: string) {
  return value.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
}

export function isSafeHref(value?: string) {
  if (!value) return false;
  const href = value.trim();
  if (href.startsWith('/') && !href.startsWith('//')) return true;
  try {
    const url = new URL(href);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

export function imageSource(value?: string) {
  if (!value || !isSafeHref(value)) return undefined;
  const href = value.trim();
  if (href.startsWith('/')) return href;
  const url = new URL(href);
  return url.protocol === 'https:' && ['res.cloudinary.com', 'images.unsplash.com'].includes(url.hostname)
    ? href
    : undefined;
}

export function isImageAsset(value?: string) {
  const source = imageSource(value);
  if (!source) return false;
  try {
    const pathname = new URL(source, 'https://portfolio.local').pathname;
    return /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(pathname);
  } catch {
    return false;
  }
}

export function isPdfAsset(value?: string) {
  if (!value || !isSafeHref(value)) return false;
  try {
    const pathname = new URL(value.trim(), 'https://portfolio.local').pathname;
    return /\.pdf$/i.test(pathname) || /\/raw\/upload\//i.test(pathname);
  } catch {
    return false;
  }
}

export function formatDate(value?: string) {
  if (!hasText(value)) return '';
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00` : value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(date);
}

export function dateValue(value?: string) {
  if (!value) return 0;
  const timestamp = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00` : value).getTime();
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

export function sortExperience(items: ExperienceContent[]) {
  return [...items].sort((first, second) => {
    if (Boolean(first.currentlyWorking) !== Boolean(second.currentlyWorking)) return first.currentlyWorking ? -1 : 1;
    return dateValue(second.startDate) - dateValue(first.startDate);
  });
}

export function sortEducation(items: EducationContent[]) {
  return [...items].sort((first, second) => dateValue(second.endDate || second.startDate) - dateValue(first.endDate || first.startDate));
}

export function certificateImage(item: CertificateContent) {
  return isImageAsset(item.assetUrl) ? imageSource(item.assetUrl) : undefined;
}

export function achievementImage(item: AchievementContent) {
  return isImageAsset(item.imageUrl) ? imageSource(item.imageUrl) : undefined;
}