import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-wider">03. Contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Let's work together</h2>
          <p className="text-muted-foreground leading-relaxed mb-10 max-w-lg mx-auto">
            I'm currently open to freelance projects and full-time opportunities.
            Whether you have a question, a project idea, or just want to say hi —
            my inbox is always open.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 gap-2"
              asChild
            >
              <a href="mailto:alex@example.com">
                <Mail size={18} />
                alex@example.com
              </a>
            </Button>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin size={16} />
              San Francisco, CA
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
