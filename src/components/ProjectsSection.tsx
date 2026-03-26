import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    title: 'CloudSync Dashboard',
    description:
      'A real-time analytics dashboard for monitoring cloud infrastructure. Features live metrics, alerting, and team collaboration with role-based access control.',
    image: 'analytics%20dashboard%20dark%20theme',
    tags: ['React', 'TypeScript', 'D3.js', 'WebSocket', 'AWS'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    title: 'Nomad Marketplace',
    description:
      'A peer-to-peer marketplace for digital nomads to find co-working spaces, accommodation, and local experiences. Built with a focus on mobile-first UX.',
    image: 'marketplace%20app%20mobile%20design',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'Stripe', 'Tailwind'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    title: 'DevFlow CLI',
    description:
      'An open-source command-line tool that automates development workflows — from scaffolding projects to deploying with a single command. 2.4k GitHub stars.',
    image: 'terminal%20code%20dark%20screen',
    tags: ['Node.js', 'Go', 'Docker', 'GitHub Actions'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    title: 'Wavelength',
    description:
      'A collaborative music discovery app where friends share and rate tracks in real-time. Integrates with Spotify and Apple Music APIs for seamless playback.',
    image: 'music%20app%20purple%20interface',
    tags: ['React Native', 'Firebase', 'Spotify API', 'Redux'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-wider">02. Projects</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Things I've built</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="bg-card border-border/50 hover:border-primary/30 transition-all duration-300 overflow-hidden group h-full flex flex-col">
                {/* Project image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={`https://img.vibestack.site/s/${project.image}/600/400`}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />

                  {/* Hover links */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-background/80 backdrop-blur-sm rounded-md hover:bg-primary/20 transition-colors"
                      aria-label={`${project.title} GitHub`}
                    >
                      <Github size={16} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-background/80 backdrop-blur-sm rounded-md hover:bg-primary/20 transition-colors"
                      aria-label={`${project.title} live demo`}
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                <CardContent className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-secondary/80 text-muted-foreground text-xs font-mono"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
