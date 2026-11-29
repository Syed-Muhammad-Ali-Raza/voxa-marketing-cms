import { useState } from 'react';
import { CheckCircle2, Mail, MapPin } from 'lucide-react';
import { PageHeader } from '../components/marketing/PageHeader';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { TextArea, TextField } from '../components/ui/Field';
import { apiErrorMessage } from '../lib/api';
import { useContactMutation } from '../hooks/useContent';
import { useSeo } from '../hooks/useSeo';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [sent, setSent] = useState(false);
  const contact = useContactMutation();

  useSeo({
    title: 'Talk to Our Team',
    description:
      'Tell us how many calls your team misses each day. We will show you which ones Voxa could handle and where a person should still step in.',
    path: '/contact',
  });

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    contact.mutate(form, {
      onSuccess: () => {
        setSent(true);
        setForm({ name: '', email: '', company: '', message: '' });
      },
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell us what your phone is doing today"
        subtitle="We will show you what Voxa could take off your team's plate. No long sales script, and no need to know how voice AI works."
      />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display text-2xl">Talk to a person on our team</h2>
            <p className="mt-3 leading-relaxed text-muted">
              We reply within one business day. If you would rather see it for yourself, start a free trial and set up an agent while you wait.
            </p>

            <div className="mt-10 space-y-6 border-t border-line pt-8">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-mist/40 text-navy">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-deep">Email us</p>
                  <p className="text-sm text-muted">hello@voxa.ai</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-mist/40 text-navy">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-deep">Our office</p>
                  <p className="text-sm text-muted">548 Market Street, San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-8 sm:p-10">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-deep text-paper">
                  <CheckCircle2 size={28} />
                </span>
                <h3 className="display text-xl">Message sent</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                  Thanks for reaching out. Someone from our team will get back to you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField label="Name" required placeholder="Jane Doe" value={form.name} onChange={update('name')} />
                  <TextField label="Email" type="email" required placeholder="jane@company.com" value={form.email} onChange={update('email')} />
                </div>
                <TextField label="Company (optional)" placeholder="Acme Inc." value={form.company} onChange={update('company')} />
                <TextArea label="How can Voxa help?" required rows={5} placeholder="We get about 40 calls a day and miss half of them." value={form.message} onChange={update('message')} />

                {contact.isError && (
                  <p className="text-sm text-danger">{apiErrorMessage(contact.error)}</p>
                )}

                <Button type="submit" size="lg" className="w-full" disabled={contact.isPending}>
                  {contact.isPending ? 'Sending' : 'Send message'}
                </Button>
              </form>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
