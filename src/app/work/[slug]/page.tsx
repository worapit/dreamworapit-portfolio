import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import WaterBackground from '@/components/identity/WaterBackground';
import ContactCard from '@/components/ui/ContactCard';
import Reveal from '@/components/motion/Reveal';
import MoreProjects from '@/components/showcase/MoreProjects';
import CaseStudy from '@/components/case/CaseStudy';
import { CASES, CASE_SLUGS } from '@/content/cases';
import { WORK_PROJECTS, CONTACT } from '@/content/work';

type Params = { params: Promise<{ slug: string }> };

/** Only the slugs with a file in src/content/cases reach a page. The
 *  rest of the work cards 404 until their case study is written. */
export function generateStaticParams() {
  return CASE_SLUGS.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = CASES[(await params).slug];
  if (!study) return {};
  return {
    title: `${study.title} — w0rapit`,
    description: study.description,
  };
}

export default async function CasePage({ params }: Params) {
  const study = CASES[(await params).slug];
  if (!study) notFound();

  return (
    <>
      <WaterBackground fixed />

      <div className="page page--case">
        <CaseStudy study={study} />

        <div className="wrap case-foot">
          <MoreProjects projects={WORK_PROJECTS} currentSlug={study.slug} />

          {/* The contact card as it already is everywhere else. */}
          <Reveal className="page__contact">
            <ContactCard
              size="compact"
              status={CONTACT.status}
              action={CONTACT.action}
              heading={
                <>
                  Let&rsquo;s build something
                  <br />
                  <em>meaningful together.</em>
                </>
              }
            />
          </Reveal>
        </div>
      </div>
    </>
  );
}
