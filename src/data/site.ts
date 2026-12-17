/** Single source of truth for personal details, navigation and page metadata. */

export interface Social {
  id: 'linkedin' | 'x' | 'medium' | 'instagram' | 'email' | 'upwork' | 'youtube' | 'github';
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
  title: 'Sr. DevOps Engineer',
  greeting: 'Hola, I am Anand',
  taglines: ['Hi 👋, I am Anand.', 'A Developer & a DevSecOps Learner'],
  intro:
    'I am a Sr. DevOps Engineer working with AWS, cloud services and open source. By day I am at 8848 Digital LLP, and I am a Top Rated freelancer on Upwork.',
  bio: [
    'I am a Sr. DevOps Engineer with experience in open-source technologies, software development, cloud services and freelancing.',
    'I enjoy building robust platforms, exploring the open-source community and cloud services, and sharing what I learn with others. I am still learning and applying DevOps practices, and now the security within them, to keep growing.',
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
  { id: 'upwork', label: 'Upwork', handle: 'Top Rated', url: 'https://www.upwork.com/freelancers/itanand/' },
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
  { emoji: '🥇', label: 'Freelancing', value: 'Top Rated on Upwork' },
  { emoji: '📚', label: 'Currently learning', value: 'Securing DevOps processes (DevSecOps) and Golang' },
  { emoji: '💬', label: 'Ask me about', value: 'DevOps, AWS services, freelancing, open source, technical interviews' },
  { emoji: '🤝', label: 'Open to', value: 'Collaboration, best started on LinkedIn' },
  { emoji: '⚡', label: 'Fun fact', value: 'Life is already fun.' },
];

export const services = [
  { title: 'DevOps and CI/CD', text: 'I work on the path from commit to production, and I am learning how to secure each step of it.' },
  { title: 'AWS and cloud', text: 'I work with AWS and other cloud services to build robust platforms.' },
  { title: 'Open source', text: 'I explore what the open-source community is building and share my own code and notes in public.' },
  { title: 'Freelance delivery', text: 'I have taken on client work through Upwork since 2020, where I am a Top Rated freelancer.' },
];

/** TODO: Anand to provide. Example entry: { name: 'Docker', icon: 'docker' } */
export const stack: StackItem[] = [];

export const internships = ['CCTech', 'Varada', 'Zenrays', 'WERP India'];

/** Title and description for every fixed page. Also used to generate the social preview images. */
export const pages = {
  home: { path: '/', title: 'Anand (itanand), Sr. DevOps Engineer', description: 'Sr. DevOps Engineer working with AWS, cloud services and open source. Top Rated freelancer on Upwork. See my work, articles and contact details.' },
  about: { path: '/about/', title: 'About', description: 'Who Anand is: Sr. DevOps Engineer, Top Rated Upwork freelancer and founder of Unusual Engineer. Bio, expertise and experience timeline.' },
  work: { path: '/work/', title: 'Work', description: 'Projects and open-source contributions by Anand, with the problem, approach and outcome of each one.' },
  writing: { path: '/writing/', title: 'Writing', description: 'Articles by Anand on DevOps, AI, security and Forward Deployed Engineering.' },
  talks: { path: '/talks/', title: 'Talks', description: 'Talks, workshops and Unusual Engineer videos by Anand.' },
  resources: { path: '/resources/', title: 'Resources', description: 'Resources picked by Anand for DevOps, AWS, security, interview prep and freelancing.' },
  contact: { path: '/contact/', title: 'Contact', description: 'Get in touch with Anand by email or LinkedIn, or start a project on Upwork.' },
} as const;

export const nav = [pages.about, pages.work, pages.writing, pages.talks, pages.resources, pages.contact];
