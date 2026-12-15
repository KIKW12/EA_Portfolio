// components/sections/Contact.tsx
import { Section } from './Section';

export const Contact = () => (
  <Section id="contact" number="06" title="Contact">
    <p className="max-w-xl font-serif text-2xl leading-snug">
      Have a project, a role or an idea worth talking about? Write to me at{' '}
      <a href="mailto:enayala12@gmail.com" className="link italic">
        enayala12@gmail.com
      </a>
      .
    </p>
  </Section>
);
