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
  name: 'Anand',
  handle: 'itanand',
  title: 'Sr. DevOps Engineer & Platform Engineer',
  greeting: 'Hola, I am Anand',
  taglines: ['Hi 👋, I am Anand.', 'A Platform Engineer & a DevSecOps Learner'],
  intro:
    'I am a Sr. DevOps Engineer and platform engineer. I build reliable infrastructure, automate operations and make tools that make software delivery easier for engineering teams. By day I am at 8848 Digital LLP.',
  bio: [
    'I am a DevOps and Platform Engineering professional with 4+ years of experience across DevOps, cloud infrastructure, software development and ERP platforms. I work where infrastructure, automation, development and operations meet.',
    'At 8848 Digital LLP I independently designed and built Launchpad, an internal platform for infrastructure provisioning, application deployment, cloud operations, monitoring, security workflows and AI-assisted incident investigation. I enjoy turning repetitive engineering work into reusable tools and platforms.',
    'Beyond engineering, I share what I learn through technical writing, blogging and public speaking, including a session at DevFest Motihari 2026. I am 3x AWS Certified and keep learning where Platform Engineering, cloud, DevSecOps and AI meet.',
  ],
  email: 'hey.itanand@gmail.com',
  employer: { name: '8848 Digital LLP', url: 'https://8848digital.com/' },
  /** Files in /public. Pages show a TODO placeholder until they exist. */
  photo: 'images/anand.jpg',
  cv: 'Anand-CV.pdf',
} as const;

export const socials: Social[] = [
  { id: 'linkedin', label: 'LinkedIn', handle: 'itanand', url: 'https://www.linkedin.com/in/itanand/' },
  { id: 'x', label: 'X', handle: '@itanand_', url: 'https://x.com/itanand_' },
  { id: 'medium', label: 'Medium', handle: '@itanand', url: 'https://medium.com/@itanand' },
  { id: 'instagram', label: 'Instagram', handle: '@data.integer', url: 'https://instagram.com/data.integer' },
  { id: 'email', label: 'Email', handle: site.email, url: `mailto:${site.email}` },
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
  { emoji: '🌱', label: 'Currently working at', value: '8848 Digital LLP, as a DevOps Engineer' },
  { emoji: '☁️', label: 'Certified', value: '3x AWS Certified' },
  { emoji: '📚', label: 'Currently learning', value: 'Securing DevOps processes (DevSecOps) and Golang' },
  { emoji: '💬', label: 'Ask me about', value: 'Platform engineering, DevOps, AWS, Frappe/ERPNext infrastructure, freelancing, open source, technical interviews' },
  { emoji: '🤝', label: 'Open to', value: 'Collaboration, best started on LinkedIn' },
  { emoji: '⚡', label: 'Fun fact', value: 'Life is already fun.' },
];

/** Numbers for the hero stats strip. From Anand's LinkedIn profile (Dec 2026). */
export const stats = [
  { value: '4+', label: 'years in DevOps and cloud' },
  { value: '3x', label: 'AWS Certified' },
  { value: '30+', label: 'DevOps interviews conducted' },
  { value: '4.7k+', label: 'LinkedIn followers' },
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

export const services = [
  { title: 'Platform engineering', text: 'I build internal tools and self-service capabilities that make infrastructure and application management simpler.' },
  { title: 'Cloud and infrastructure', text: 'I design and run cloud infrastructure across AWS, Azure and other hosting environments.' },
  { title: 'DevOps and automation', text: 'I build CI/CD pipelines, infrastructure automation and deployment workflows with Docker, Kubernetes, Ansible, Terraform and Jenkins.' },
  { title: 'Frappe / ERPNext infrastructure', text: 'I handle ERP deployments, upgrades, backups, performance, database reliability and production operations.' },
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
  home: { path: '/', title: 'Anand (itanand), Sr. DevOps Engineer', description: 'Sr. DevOps and platform engineer working with AWS, Kubernetes, Terraform and Frappe/ERPNext infrastructure. 3x AWS Certified. See my work, talks and articles.' },
  about: { path: '/about/', title: 'About', description: 'Who Anand is: Sr. DevOps and platform engineer, 3x AWS Certified, speaker and founder of Unusual Engineer. Bio, expertise and experience timeline.' },
  work: { path: '/work/', title: 'Work', description: 'Projects and open-source contributions by Anand, with the problem, approach and outcome of each one.' },
  writing: { path: '/writing/', title: 'Writing', description: 'Articles by Anand on DevOps, AI, security and Forward Deployed Engineering.' },
  talks: { path: '/talks/', title: 'Talks', description: 'Talks, workshops and Unusual Engineer videos by Anand.' },
  resources: { path: '/resources/', title: 'Resources', description: 'Resources picked by Anand for DevOps, AWS, security, interview prep and freelancing.' },
  contact: { path: '/contact/', title: 'Contact', description: 'Get in touch with Anand by email at hey.itanand@gmail.com or on LinkedIn.' },
} as const;

export const nav = [pages.about, pages.work, pages.writing, pages.talks, pages.resources, pages.contact];
