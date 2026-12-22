import type { Metadata } from 'next';
import { SiteNav } from '@/components/layout/SiteNav';
import { getPortfolioContent } from '@/lib/api/portfolio-content';
import { AboutContact } from './components/AboutContact';
import { AboutHero } from './components/AboutHero';
import { AboutNavigation } from './components/AboutNavigation';
import { AboutStory } from './components/AboutStory';
import { ExpertiseOverview } from './components/ExpertiseOverview';
import { ProfessionalTimeline } from './components/ProfessionalTimeline';
import { RecognitionSection } from './components/RecognitionSection';
import { SocialLinksSection } from './components/SocialLinksSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { hasBiography, hasExpertise, hasJourney, hasRecognition, hasSocialLinks, hasTestimonials } from './components/about-utils';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About',
  description: 'Meet the software developer behind the work, explore professional experience, and learn more about an interest in AI engineering.',
};

export default async function AboutPage() {
  const content = await getPortfolioContent();
  const sections = [
    hasBiography(content.profile) && { id: 'story', label: 'Story' },
    hasExpertise(content) && { id: 'expertise', label: 'Expertise' },
    hasJourney(content) && { id: 'journey', label: 'Journey' },
    hasRecognition(content) && { id: 'recognition', label: 'Recognition' },
    hasTestimonials(content) && { id: 'testimonials', label: 'Testimonials' },
    hasSocialLinks(content) && { id: 'elsewhere', label: 'Elsewhere' },
    { id: 'contact', label: 'Contact' },
  ].filter((section): section is { id: string; label: string } => Boolean(section));

  return (
    <main className="min-h-screen">
      <div className="about-container"><SiteNav /></div>
      <article>
        <AboutHero profile={content.profile} />
        <div className="about-container"><AboutNavigation sections={sections} /></div>
        <div className="about-container pb-20 pt-10 max-[700px]:pb-12 max-[700px]:pt-6">
          {hasBiography(content.profile) && <AboutStory profile={content.profile} />}
          {hasExpertise(content) && <ExpertiseOverview skills={content.skills} services={content.services} />}
          {hasJourney(content) && <ProfessionalTimeline experience={content.experience} education={content.education} />}
          {hasRecognition(content) && <RecognitionSection certificates={content.certificates} achievements={content.achievements} />}
          {hasTestimonials(content) && <TestimonialsSection testimonials={content.testimonials} />}
          {hasSocialLinks(content) && <SocialLinksSection items={content.socialLinks} />}
          <AboutContact profile={content.profile} contact={content.contact} />
        </div>
      </article>
    </main>
  );
}