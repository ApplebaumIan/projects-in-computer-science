import {Tags, type Project} from './showcase';

// CommonJS data source is also consumed by the showcase page-generation plugin.
export const demoLineupProjects: Project[] = require('./demoLineupProjects');

// Inject language tags (generated at build time) for demo lineup projects
import languagesMapping from './showcaseLanguages.json';
for (const proj of demoLineupProjects) {
  try {
    const langs: string[] | undefined = (languagesMapping as any)[proj.slug];
    if (!langs || !Array.isArray(langs) || !langs.length) continue;
    const validLangs = langs.filter(l => (Tags as any)[l]);
    if (!validLangs.length) continue;
    proj.tags = Array.from(new Set([...(proj.tags || []), ...validLangs]));
  } catch (e) {
    // swallow enrichment errors
  }
}

// Sections configuration for demo lineup
export const demoSections = {
  '001': {
    name: 'Section 001',
    time: '9:30-10:50am EST',
    location: 'SERC 306',
    youtubeId: 'RB75NguBdeM',
    projectSlugs: ['aster-001', 'piggyback-learning-001', 'cnc-auto-layout-001'],
  },
  '002': {
    name: 'Section 002',
    time: '2:00pm to 3:20pm EST',
    location: 'SERC 306',
    projectSlugs: ['attention-checks-002', 'vulnhunter-002', 'personalized-vsd-002'],
  },
};
