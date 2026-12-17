/** Single source of truth for personal details, navigation and page metadata. */

export interface Social {
  id: 'linkedin' | 'x' | 'medium' | 'instagram' | 'email' | 'youtube' | 'github';
  label: string;
  handle: string;
  url: string;
}

export interface StackItem {
  name: string;
  /** simple-icons slug (https://simpleicons.org). Without one, a monogram is shown. */
  icon?: string;
}

export const resourceCategories = ['DevOps', 'AWS', 'Security', 'Interview prep', 'Freelancing'] as const;

export const site = {
  name: 'Anand Mohan',
  /** Short name for friendly copy. */
  firstName: 'Anand',
  handle: 'itanand',
  title: 'Sr. DevOps Engineer & Platform Engineer',
  /** Eyebrow line above the hero headline. */
  greeting: 'Senior DevOps & Platform Engineer',
  /** Hero headline lines; the first one is shown when animation is off. */
  taglines: ["I'm Anand Mohan.", 'I build cloud platforms.', 'I automate infrastructure.', 'I ship software reliably.'],
  intro:
    'I am a Senior DevOps Engineer and Platform Engineer passionate about building reliable infrastructure, automating operations, and creating tools that simplify software delivery for engineering teams.',
  bio: [
    'I am a Senior DevOps Engineer and Platform Engineering professional with 5+ years of experience across cloud infrastructure, DevOps, software development, automation and ERP platforms. I enjoy building reliable systems, simplifying complex operations and creating tools that improve the software delivery experience for engineering teams.',
    'At 8848 Digital LLP, I independently designed and built Launchpad, an internal engineering platform focused on infrastructure provisioning, application deployment, cloud operations, monitoring, security workflows and AI-assisted incident investigation. My work revolves around transforming repetitive operational tasks into automated, scalable and reusable engineering platforms.',
    'Beyond engineering, I actively contribute to the developer community through technical writing, blogging and public speaking. I have shared my experiences at DevFest Motihari, GDG Cloud Motihari, a Docker community event in Bengaluru and T-Hub Hyderabad. I am 3x AWS Certified and continuously explore the intersection of Platform Engineering, Cloud, DevSecOps, automation and AI.',
  ],
  email: 'hey.itanand@gmail.com',
  employer: { name: '8848 Digital LLP', url: 'https://8848digital.com/' },
  /** Files in /public. Pages show a TODO placeholder until they exist. */
  photo: 'images/anand.jpg',
  cv: 'Anand-CV.pdf',
  location: { locality: 'Motihari', region: 'Bihar', country: 'IN' },
  alumniOf: 'Rajasthan Technical University',
  /** Google Search Console "HTML tag" verification code (the content value only). */
  googleSiteVerification: 'lchCOMV6Uw1AKHrN8VrIhpgoNzgHU_qmUVR-7g5iiGE',
} as const;

/** Topics for search engines (JSON-LD knowsAbout). Keep to things Anand actually works with. */
export const expertise = [
  'DevOps',
  'Platform Engineering',
  'Frappe Framework',
  'ERPNext',
  'ERPNext setup and hosting',
  'Frappe Cloud',
  'Amazon Web Services (AWS)',
  'Microsoft Azure',
  'Google Cloud',
  'Docker',
  'Kubernetes',
  'Terraform',
  'Ansible',
  'Jenkins',
  'CI/CD',
  'MariaDB',
  'Redis',
  'DevSecOps',
  'Site Reliability Engineering',
  'Open source',
];

export const socials: Social[] = [
  { id: 'linkedin', label: 'LinkedIn', handle: 'itanand', url: 'https://www.linkedin.com/in/itanand/' },
  { id: 'x', label: 'X', handle: '@itanand_', url: 'https://x.com/itanand_' },
  { id: 'medium', label: 'Medium', handle: '@itanand', url: 'https://medium.com/@itanand' },
  { id: 'instagram', label: 'Instagram', handle: '@data.integer', url: 'https://instagram.com/data.integer' },
  { id: 'email', label: 'Email', handle: 'Say hello', url: `mailto:${site.email}` },
  // TODO: confirm. The documented URL (/channel/unusualengineer) returns 404; this handle resolves.
  { id: 'youtube', label: 'YouTube', handle: 'Unusual Engineer', url: 'https://www.youtube.com/@unusualengineer' },
  { id: 'github', label: 'GitHub', handle: 'itanand', url: 'https://github.com/itanand' },
];

export function social(id: Social['id']): Social {
  const match = socials.find((s) => s.id === id);
  if (!match) throw new Error(`Unknown social link: ${id}`);
  return match;
}

export const quickFacts = [
  { label: 'Currently', value: 'DevOps Engineer at 8848 Digital LLP' },
  { label: 'Certified', value: '3x AWS Certified' },
  { label: 'Speaking', value: 'DevFest, GDG Cloud, Docker community and T-Hub events' },
  { label: 'Learning', value: 'DevSecOps and Golang' },
  { label: 'Ask me about', value: 'Platform engineering, DevOps, AWS, Frappe/ERPNext infrastructure, open source, technical interviews' },
  { label: 'Open to', value: 'Collaboration, best started on LinkedIn' },
];

/** Numbers for the hero stats strip. */
export const stats = [
  { value: '5+', label: 'years in DevOps and cloud' },
  { value: '3x', label: 'AWS Certified' },
  { value: '30+', label: 'DevOps interviews conducted' },
  { value: '4+', label: 'talks at tech community events' },
];

export interface Certification {
  name: string;
  issuer: string;
  issued?: string;
  expires?: string;
  credentialId?: string;
}

export const certifications: Certification[] = [
  // TODO: Anand to list the three AWS certifications (names and dates); LinkedIn only says "3x AWS Certified".
  { name: '3x AWS Certified', issuer: 'Amazon Web Services' },
  { name: 'Google Certified Educator Level 1', issuer: 'Google for Education', issued: 'May 2026', expires: 'May 2029', credentialId: '182809364' },
  { name: 'Gemini Certified Faculty', issuer: 'Google for Education', issued: 'May 2026', expires: 'May 2029', credentialId: '183051529' },
];

export const certificationsUrl = 'https://www.linkedin.com/in/itanand/details/certifications/';

export const services: { title: string; text: string; href?: string }[] = [
  { title: 'Platform engineering', text: 'I build internal tools and self-service capabilities that make infrastructure and application management simpler.' },
  { title: 'Cloud and infrastructure', text: 'I design and run cloud infrastructure across AWS, Azure and other hosting environments.' },
  { title: 'DevOps and automation', text: 'I build CI/CD pipelines, infrastructure automation and deployment workflows with Docker, Kubernetes, Ansible, Terraform and Jenkins.' },
  { title: 'Frappe / ERPNext infrastructure', text: 'I handle ERP deployments, upgrades, backups, performance, database reliability and production operations.', href: '/frappe-erpnext/' },
];

/** From Anand's LinkedIn profile. AWS and Azure have no simple-icons entry, so they show a monogram. */
export const stack: StackItem[] = [
  { name: 'AWS' },
  { name: 'Azure' },
  { name: 'Google Cloud', icon: 'googlecloud' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Kubernetes', icon: 'kubernetes' },
  { name: 'Terraform', icon: 'terraform' },
  { name: 'Ansible', icon: 'ansible' },
  { name: 'Jenkins', icon: 'jenkins' },
  { name: 'Portainer', icon: 'portainer' },
  { name: 'Python', icon: 'python' },
  { name: 'FastAPI', icon: 'fastapi' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'MariaDB', icon: 'mariadb' },
  { name: 'Redis', icon: 'redis' },
  { name: 'Frappe / ERPNext', icon: 'frappe' },
];

export const internships = ['CCTech', 'Varada', 'Zenrays', 'WERP India'];

/** Title and description for every fixed page. Also used to generate the social preview images. */
export const pages = {
  home: { path: '/', title: 'Anand Mohan (itanand) | DevOps Engineer for Frappe, ERPNext, AWS and Kubernetes', description: 'Anand Mohan (itanand), Senior DevOps and platform engineer with 5+ years in Frappe and ERPNext setup and hosting, AWS, Kubernetes, Terraform and CI/CD.' },
  about: { path: '/about/', title: 'About', description: 'About Anand Mohan (itanand): Senior DevOps and platform engineer, Frappe/ERPNext infrastructure specialist, 3x AWS Certified and tech speaker.' },
  erpnext: { path: '/frappe-erpnext/', title: 'Frappe & ERPNext Setup, Hosting and DevOps', description: 'ERPNext and Frappe setup, hosting, CI/CD, upgrades, backups and performance by Anand Mohan, a DevOps engineer who runs Frappe infrastructure in production.' },
  work: { path: '/work/', title: 'Work', description: 'Projects by Anand Mohan: Launchpad, DevOps Interview Prep and open-source DevOps work, with the problem, approach and outcome of each.' },
  writing: { path: '/writing/', title: 'Writing', description: 'Articles by Anand Mohan on DevOps, AI, security and Forward Deployed Engineering.' },
  talks: { path: '/talks/', title: 'Talks', description: 'Talks by Anand Mohan at DevFest, GDG Cloud Motihari, Docker community and T-Hub events, on cloud, open source and AI.' },
  resources: { path: '/resources/', title: 'Resources', description: 'DevOps, AWS, security and interview prep resources picked by Anand Mohan.' },
  contact: { path: '/contact/', title: 'Contact', description: 'Contact Anand Mohan (itanand) about DevOps, platform engineering or Frappe/ERPNext infrastructure, by email or LinkedIn.' },
} as const;

export const nav = [pages.about, pages.erpnext, pages.work, pages.writing, pages.talks, pages.resources, pages.contact];

/** Short labels for the nav, where a page title is too long. */
export const navLabel = (page: { path: string; title: string }) => (page.path === pages.erpnext.path ? 'ERPNext' : page.title);
