import type { ComponentType } from 'react';
import { About } from '../components/About';
import { Skills } from '../components/Skills';
import { Experience } from '../components/Experience';
import { Projects } from '../components/Projects';
import { Research } from '../components/Research';
import { Certifications } from '../components/Certifications';
import { Training } from '../components/Training';
import { CommunityManagement } from '../components/CommunityManagement';
import { ContentCreation } from '../components/ContentCreation';
import { Contact } from '../components/Contact';
import { PageHeader } from '../components/PageHeader';
import { NextPage } from '../components/NextPage';
import { ExpertiseOrbit } from '../components/ExpertiseOrbit';
import { useLang } from '../i18n';
import { useScrollOnPageEnter, type PageId } from '../lib/router';

/** The sections of each page, in reading order (ids must match PAGE_SECTIONS in lib/router). */
const CONTENT: Record<Exclude<PageId, 'home'>, ComponentType[]> = {
  profile: [About],
  expertise: [Skills, Certifications],
  journey: [Experience, Training],
  work: [Projects, Research],
  media: [CommunityManagement, ContentCreation],
  contact: [Contact],
};

export function InnerPage({ page }: { page: Exclude<PageId, 'home'> }) {
  useScrollOnPageEnter();
  const { t } = useLang();
  return (
    <>
      <PageHeader page={page} aside={page === 'profile' ? undefined : <ExpertiseOrbit label={t.skills.marqueeLabel} />} />
      {CONTENT[page].map((C, i) => (
        <C key={i} />
      ))}
      <NextPage page={page} />
    </>
  );
}
