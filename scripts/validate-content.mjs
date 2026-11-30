import { existsSync, readFileSync } from 'node:fs';
import { profile } from '../src/content/profile.ts';
import { ui } from '../src/content/ui.ts';
import { projects } from '../src/content/projects.ts';
import { jobs } from '../src/content/experience.ts';
import { research } from '../src/content/research.ts';
import { notes } from '../src/content/notes.ts';
import { toolGroups } from '../src/content/toolkit.ts';

const failures = [];
const check = (assertion, message) => { if (!assertion) failures.push(message); };

check(existsSync(new URL('../public' + profile.cv, import.meta.url)), 'The downloadable CV must exist');
check(existsSync(new URL('../public/favicon.svg', import.meta.url)), 'The favicon must exist');
check(profile.github.startsWith('https://'), 'GitHub must be an HTTPS link');
check(profile.weatherRepository.startsWith('https://'), 'Weather source repository link missing');
for (const lang of ['en', 'vi']) {
  check(ui[lang].intro.name === 'Trần Gia Kiệt' && ui[lang].intro.explore.length > 0 && ui[lang].intro.lines.length === 3, `${lang}: Coastal Cover identity, exploration label and three greeting lines required`);
  check(ui[lang].hero.body.length >= 60, `${lang}: Hero needs substantive copy`);
  for (const [key, project] of Object.entries(projects)) {
    check(project[lang].intro.length >= 45, `${lang}: ${key} overview`);
    check(project[lang].limitations.length >= 50, `${lang}: ${key} scope caveat`);
  }
  for (const [key, job] of Object.entries(jobs)) check(job[lang].points.length >= 2, `${lang}: ${key} role detail`);
  for (const [key, note] of Object.entries(notes)) check(note[lang].parts.length >= 3, `${lang}: ${key} technical note`);
}
check(Object.keys(projects).length === 2, 'Expected Weather and Tiki');
check(Object.keys(jobs).length === 3, 'Expected Bosch, SGOD Data Engineer and SGOD Back End Developer');
check(research.length === 4 && new Set(research.map(r => r.id)).size === 4 && research.every(r => /^https:\/\//.test(r.url)), 'Expected four distinct research records with evidence');
check(toolGroups.length === 4, 'Tool taxonomy must remain purposeful');
check(projects.weather.en.limitations.includes('not 52 independent monitoring stations'), 'Forecast observations must not be misrepresented');
check(projects.weather.en.quality.some(p => p.includes('32 dbt tests')), '32 dbt tests missing');
check(profile.education.graduation === '2027-03' && profile.education.start === '2023-09' && profile.education.gpa === '3.75/4.00', 'Education expected date must match CV');
const content = ['ui', 'projects', 'experience', 'notes', 'research', 'toolkit'].map(name => readFileSync(new URL(`../src/content/${name}.ts`, import.meta.url), 'utf8')).join('\n');
for (const phrase of ['Designed to be explored', 'seamless experience', 'cutting edge', 'passionate about', 'Currently at Bosch BGSV']) {
  check(!content.toLowerCase().includes(phrase.toLowerCase()), `Generic/incorrect phrase: ${phrase}`);
}
if (failures.length) {
  console.error(failures.map(message => `FAIL ${message}`).join('\n'));
  process.exitCode = 1;
} else console.log('Content validated: two languages, two projects, three roles, four research records, three notes and CV.');
