import type { Metadata } from 'next';
import { connection } from 'next/server';
import Link from 'next/link';
import { ArrowUpRight, BriefcaseBusiness, Mail, MessageCircle } from 'lucide-react';
import { CopyEmailButton } from '@/components/contact/CopyEmailButton';
import { SiteNav } from '@/components/layout/SiteNav';
import { getContactPageContent } from '@/lib/api/portfolio-content';
import type { ContactContent } from '@/lib/api/portfolio-content';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Muhammad Bilal about product engineering, collaborations, and thoughtful conversations.',
};

function whatsappHref(value: string) {
  if (value.startsWith('http')) return value;
  return `https://wa.me/${value.replace(/[^\d+]/g, '')}`;
}

function externalHref(value: string, kind: 'linkedin' | 'whatsapp') {
  if (kind === 'whatsapp') return whatsappHref(value);
  return value.startsWith('http') ? value : `https://www.linkedin.com/in/${value}`;
}

export default async function ContactPage() {
  await connection();
  const { contact: managedContact, profile } = await getContactPageContent();
  const contact: ContactContent = {
    ...managedContact,
    email: managedContact?.email || profile?.email,
    whatsapp: managedContact?.whatsapp || profile?.contactNumber,
  };
  const emailValue = contact.email?.trim().replace(/^mailto:/i, '');
  const channels = [
    { label: 'Email', value: emailValue, Icon: Mail, href: emailValue ? `mailto:${emailValue}` : undefined },
    { label: 'LinkedIn', value: contact.linkedin?.trim(), Icon: BriefcaseBusiness, href: contact.linkedin?.trim() ? externalHref(contact.linkedin.trim(), 'linkedin') : undefined },
    { label: 'WhatsApp', value: contact.whatsapp?.trim(), Icon: MessageCircle, href: contact.whatsapp?.trim() ? externalHref(contact.whatsapp.trim(), 'whatsapp') : undefined },
  ];
  const availableChannels = channels.filter(
    (channel): channel is typeof channel & { href: string } => Boolean(channel.href),
  );

  return (
    <main id="main-content" className="mx-auto min-h-screen w-[min(1440px,calc(100%-112px))] text-[#f4f2ee] max-[1020px]:w-[min(1440px,calc(100%-72px))] max-[760px]:w-[calc(100%-36px)] max-[420px]:w-[calc(100%-28px)]">
      <SiteNav />
      <article className="mx-auto max-w-[1180px] pb-24 pt-8 max-[760px]:pb-16 max-[760px]:pt-6">
        <h1 className="mb-8 text-[clamp(34px,4.5vw,54px)] font-extrabold leading-none tracking-[-0.065em]" data-motion="title">
          Contact<span className="text-[#f06445]">.</span>
        </h1>

        <section className="grid gap-px border border-white/10 bg-white/10 lg:grid-cols-[1.35fr_.65fr]" data-reveal>
          <div className="bg-[#1d1d1d] p-[clamp(24px,5vw,64px)]">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9c9b98]">Reach out directly</p>
            <div className="mt-8 grid gap-3">
              {availableChannels.length > 0 ? availableChannels.map(({ label, value, Icon, href }) => (
                label === 'Email' && value ? (
                  <div key={label} className="flex items-stretch gap-2">
                    <a href={href} className="group flex min-w-0 flex-1 items-center justify-between border border-white/10 bg-[#242424] p-5 transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#f06445] hover:bg-[#f06445] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] active:scale-[.99]">
                      <span className="flex min-w-0 items-center gap-4"><Icon size={18} strokeWidth={1.7} className="shrink-0" /><span className="min-w-0"><span className="block text-[10px] font-bold uppercase tracking-[0.16em] opacity-60">{label}</span><span className="mt-1 block truncate text-sm font-medium">{value}</span></span></span>
                      <ArrowUpRight className="shrink-0 transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1" size={19} aria-hidden="true" />
                    </a>
                    <CopyEmailButton email={value} />
                  </div>
                ) : (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border border-white/10 bg-[#242424] p-5 transition-all duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#f06445] hover:bg-[#f06445] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] active:scale-[.99]">
                    <span className="flex items-center gap-4"><Icon size={18} strokeWidth={1.7} /><span><span className="block text-[10px] font-bold uppercase tracking-[0.16em] opacity-60">{label}</span><span className="mt-1 block text-sm font-medium">{value}</span></span></span>
                    <ArrowUpRight className="transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1" size={19} aria-hidden="true" />
                  </a>
                )
              )) : <p className="m-0 border border-white/10 bg-[#242424] p-5 text-sm leading-6 text-[#b5b2ad]">Contact details are temporarily unavailable. Please check back soon.</p>}
            </div>
          </div>

          <aside className="flex flex-col justify-between bg-[#f06445] p-[clamp(24px,5vw,48px)] text-[#171717]">
            <div>
              <BriefcaseBusiness size={24} strokeWidth={1.6} />
              <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.18em] opacity-65">Availability</p>
              <h2 className="mt-4 text-3xl font-black leading-none tracking-[-0.06em]">{contact.currentlyWorking ? 'Currently working' : 'Open to a conversation'}</h2>
              {(contact.currentRole || contact.currentCompany) && <p className="mt-5 text-lg font-semibold">{[contact.currentRole, contact.currentCompany].filter(Boolean).join(' · ')}</p>}
              {contact.currentPackage && <p className="mt-3 text-sm font-medium opacity-75">{contact.currentPackage}</p>}
            </div>
            <p className="mt-16 max-w-[280px] text-sm leading-6 opacity-80">{contact.availabilityMessage || 'Feel free to reach out on whichever platform works best for you.'}</p>
          </aside>
        </section>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9c9b98]" data-reveal>
          {profile?.location && <span>Based in {profile.location}</span>}
          <Link className="group inline-flex items-center gap-2 text-[#f4f2ee] transition-colors hover:text-[#f06445]" href="/projects">View my projects <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={15} /></Link>
        </div>
      </article>
    </main>
  );
}
