export const LINKS = {
  email: 'me@bakman.build',
  github: 'https://github.com/tiemma',
  linkedin: 'https://www.linkedin.com/in/emmanuel-bakare-1b8018122/',
  x: 'https://twitter.com/tiemmabakare',
  costgraph: 'https://costgraph.ai',
  ipv6: 'https://aws.amazon.com/about-aws/whats-new/2025/07/amazon-cloudwatch-adds-ipv6-support/',
  euler25: 'https://medium.com/an-idea/solving-project-euler-problem-25-4318b8df8bf7',
  blog: 'https://blog.bakman.build',
}

export const PROJECTS = [
  { name: 'sonic-express', about: 'Writes your Swagger docs by watching your API answer requests.' },
  { name: 'sonic-distribute', about: 'MapReduce for TypeScript. Bring the logic, it finds the workers.' },
  { name: 'sonic-dr', about: 'Database backup and restore, split across machines.' },
  { name: 'oci-containers', about: 'Containers taken apart by hand, from the articles.' },
].map((project) => ({ ...project, url: `${LINKS.github}/${project.name}` }))

const blogPost = (slug: string) => `${LINKS.blog}/blogs/${slug}.html`

export const WRITING = [
  { name: 'Transitioning from IC to leadership', end: '2025', url: blogPost('lessons-learned-transitioning-from-ic-to-leadership') },
  { name: 'Unravelling mathematical threesomes', end: '2024', url: blogPost('unravelling-mathematical-threesomes') },
  { name: 'Exploring the math of thresholds', end: '2024', url: blogPost('exploring-the-math-of-thresholds') },
  { name: 'Consideration in common law', end: '2024', url: blogPost('consideration-in-common-law') },
  { name: 'Why is Go panicking', end: '2021', url: 'https://medium.com/@tiemma/why-is-go-panicking-31ba2351986b' },
  { name: 'Solving Project Euler problem 25', end: '2020', url: LINKS.euler25 },
]

export const DEGREES = [
  { name: 'Engineering', about: 'University of Lagos', end: 'BSc' },
  { name: 'Law', about: 'The University of Law', end: 'Postgraduate' },
  { name: 'Business', about: 'Quantic', end: 'MBA' },
]
