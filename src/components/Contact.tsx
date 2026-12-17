import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import ContactCards from '@/components/ContactCards';
import ContactForm from '@/components/ContactForm';

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-neutral-200 bg-neutral-50">
      <div className="container-site py-24 lg:py-32">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Better Healthcare Systems."
          description="Have a hospital or dental clinic that needs a better way to operate? Let's talk."
        />

        <div className="mt-14">
          <Reveal>
            <ContactCards />
          </Reveal>

          <Reveal delay={120} className="mt-10">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
