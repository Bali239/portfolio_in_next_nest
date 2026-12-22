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

import {
  hasBiography,
  hasExpertise,
  hasJourney,
  hasRecognition,
  hasSocialLinks,
  hasTestimonials,
} from './components/about-utils';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About | Muhammad Bilal',
  description:
    'Get to know Muhammad Bilal, explore his software development expertise, professional journey, education, and achievements.',
};

export default async function AboutPage() {
  const content = await getPortfolioContent();

  const showStory = hasBiography(content.profile);
  const showExpertise = hasExpertise(content);
  const showJourney = hasJourney(content);
  const showRecognition = hasRecognition(content);
  const showTestimonials = hasTestimonials(content);
  const showSocialLinks = hasSocialLinks(content);

  const sections = [
    showStory && { id: 'story', label: 'Story' },
    showExpertise && { id: 'expertise', label: 'Expertise' },
    showJourney && { id: 'journey', label: 'Journey' },
    showRecognition && { id: 'recognition', label: 'Recognition' },
    showTestimonials && { id: 'testimonials', label: 'Testimonials' },
    showSocialLinks && { id: 'elsewhere', label: 'Elsewhere' },
    { id: 'contact', label: 'Contact' },
  ].filter((section): section is { id: string; label: string } => Boolean(section));

  return (
    <main id="main-content" className="min-h-screen">
      <div className="about-container">
        <SiteNav />
      </div>

      <article>
        {/* Introduction */}
        <AboutHero profile={content.profile} content={content} />

        {/* Section navigation */}
        {sections.length > 1 && (
          <div className="about-container">
            <AboutNavigation sections={sections} />
          </div>
        )}

        {/* Profile content */}
        <div className="about-container pb-20 pt-10 max-[700px]:pb-12 max-[700px]:pt-6">
          {showStory && <AboutStory profile={content.profile} />}

          {showExpertise && (
            <ExpertiseOverview
              skills={content.skills}
              services={content.services}
            />
          )}

          {showJourney && (
            <ProfessionalTimeline
              experience={content.experience}
              education={content.education}
            />
          )}

          {showRecognition && (
            <RecognitionSection
              certificates={content.certificates}
              achievements={content.achievements}
            />
          )}

          {showTestimonials && (
            <TestimonialsSection testimonials={content.testimonials} />
          )}

          {showSocialLinks && (
            <SocialLinksSection items={content.socialLinks} />
          )}

          {/* Final call to action */}
          <AboutContact
            profile={content.profile}
            contact={content.contact}
          />
        </div>
      </article>
    </main>
  );
}