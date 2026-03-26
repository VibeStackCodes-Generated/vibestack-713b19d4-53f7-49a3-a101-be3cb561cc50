import { motion } from 'framer-motion';
import { Code2, Server, Palette, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const skills = [
  {
    icon: Code2,
    title: 'Frontend',
    description: 'React, TypeScript, Next.js, Tailwind CSS, Framer Motion',
  },
  {
    icon: Server,
    title: 'Backend',
    description: 'Node.js, Python, PostgreSQL, Redis, GraphQL',
  },
  {
    icon: Palette,
    title: 'Design',
    description: 'Figma, UI/UX principles, responsive design, accessibility',
  },
  {
    icon: Zap,
    title: 'DevOps',
    description: 'AWS, Docker, CI/CD, Vercel, GitHub Actions',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-wider">01. About Me</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">A bit about myself</h2>

          <div className="grid md:grid-cols-[1fr_auto] gap-12 items-start">
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a full-stack developer based in San Francisco with over 5 years of
                experience building web applications that solve real problems. I started
                coding in college, fell in love with the creative process, and never looked back.
              </p>
              <p>
                My journey has taken me from scrappy startups to established tech companies,
                where I've shipped products used by hundreds of thousands of users. I care
                deeply about clean code, thoughtful architecture, and creating interfaces
                that feel intuitive and fast.
              </p>
              <p>
                When I'm not coding, you'll find me hiking the Bay Area trails, experimenting
                with espresso recipes, or contributing to open-source projects. I believe
                technology should be accessible to everyone, and I'm passionate about
                building tools that make people's lives easier.
              </p>
            </div>

            <div className="hidden md:block relative">
              <div className="w-64 h-72 rounded-lg overflow-hidden border-2 border-primary/20 relative">
                <img
                  src="https://img.vibestack.site/s/developer%20portrait%20studio%20lighting/400/480"
                  alt="Alex Rivera portrait"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/10" />
              </div>
              <div className="absolute -bottom-3 -right-3 w-64 h-72 rounded-lg border-2 border-primary/30 -z-10" />
            </div>
          </div>
        </motion.div>

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="bg-card border-border/50 hover:border-primary/30 transition-colors duration-300 h-full">
                <CardContent className="p-6">
                  <skill.icon size={24} className="text-primary mb-3" />
                  <h3 className="font-semibold mb-2">{skill.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {skill.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
