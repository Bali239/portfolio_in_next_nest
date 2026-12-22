import 'server-only';
import { getPublicContent } from '@/lib/api/content';

export interface OrderedContent {
  id: string;
  order?: number;
}

export interface ProfileContent {
  fullName?: string;
  professionalTitle?: string;
  shortIntroduction?: string;
  biography?: string;
  profileImage?: string;
  resumeUrl?: string;
  email?: string;
  contactNumber?: string;
  location?: string;
  availabilityStatus?: string;
  heroContent?: string;
  aboutContent?: string;
}

export interface SkillProjectSummary {
  id: string;
  name: string;
  slug?: string;
  summary?: string;
  coverImage?: { url: string; alt?: string };
}

export interface SkillContent extends OrderedContent {
  slug?: string;
  name: string;
  category?: string;
  description?: string;
  logo?: string | null;
  expertise?: number | null;
  startedAt?: string | null;
  experienceDuration?: string;
  concepts?: string[];
  projects?: SkillProjectSummary[];
  featured?: boolean;
  displayOrder?: number;
  isPublished?: boolean;
}

export interface ExperienceContent extends OrderedContent {
  company: string;
  position: string;
  employmentType?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  currentlyWorking?: boolean;
  description?: string;
  responsibilities?: string[];
  technologies?: string[];
}

export interface EducationContent extends OrderedContent {
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  description?: string;
}

export interface CertificateContent extends OrderedContent {
  title: string;
  issuingOrganization: string;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  description?: string;
  assetUrl?: string;
}

export interface AchievementContent extends OrderedContent {
  title: string;
  description?: string;
  date?: string;
  organization?: string;
  imageUrl?: string;
}

export interface ServiceContent extends OrderedContent {
  title: string;
  description?: string;
  icon?: string;
  features?: string[];
}

export interface TestimonialContent extends OrderedContent {
  clientName: string;
  designation?: string;
  company?: string;
  content: string;
  profileImage?: string;
  rating?: number;
}

export interface SocialLinkContent extends OrderedContent {
  platform: string;
  label?: string;
  url: string;
  icon?: string;
}

export interface ContactContent {
  headline?: string;
  intro?: string;
  email?: string;
  linkedin?: string;
  whatsapp?: string;
  currentlyWorking?: boolean;
  currentCompany?: string;
  currentRole?: string;
  currentPackage?: string;
  availabilityMessage?: string;
}

export interface PortfolioContent {
  profile: ProfileContent | undefined;
  skills: SkillContent[];
  skillsLoadError: boolean;
  experience: ExperienceContent[];
  education: EducationContent[];
  certificates: CertificateContent[];
  achievements: AchievementContent[];
  services: ServiceContent[];
  testimonials: TestimonialContent[];
  socialLinks: SocialLinkContent[];
  contact: ContactContent | undefined;
}

async function loadCategory<T>(type: string): Promise<T[]> {
  try {
    return await getPublicContent<T>(type);
  } catch {
    return [];
  }
}

async function loadSkills(): Promise<{ items: SkillContent[]; unavailable: boolean }> {
  try {
    return { items: await getPublicContent<SkillContent>('skills'), unavailable: false };
  } catch {
    return { items: [], unavailable: true };
  }
}

export async function getPortfolioContent(): Promise<PortfolioContent> {
  const [profiles, skillResult, experience, education, certificates, achievements, services, testimonials, socialLinks, contacts] = await Promise.all([
    loadCategory<ProfileContent>('profile'),
    loadSkills(),
    loadCategory<ExperienceContent>('experience'),
    loadCategory<EducationContent>('education'),
    loadCategory<CertificateContent>('certificates'),
    loadCategory<AchievementContent>('achievements'),
    loadCategory<ServiceContent>('services'),
    loadCategory<TestimonialContent>('testimonials'),
    loadCategory<SocialLinkContent>('social-links'),
    loadCategory<ContactContent>('contact'),
  ]);

  return {
    profile: profiles[0],
    skills: skillResult.items.filter((skill) => skill.isPublished === true),
    skillsLoadError: skillResult.unavailable,
    experience,
    education,
    certificates,
    achievements,
    services,
    testimonials,
    socialLinks,
    contact: contacts[0],
  };
}

export async function getContactPageContent() {
  const [contacts, profiles] = await Promise.all([
    loadCategory<ContactContent>('contact'),
    loadCategory<ProfileContent>('profile'),
  ]);

  return { contact: contacts[0], profile: profiles[0] };
}