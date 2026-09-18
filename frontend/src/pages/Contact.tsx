import { useState } from 'react';
import { CheckCircle2, Mail, MapPin } from 'lucide-react';
import { PageHeader } from '../components/marketing/PageHeader';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { TextArea, TextField } from '../components/ui/Field';
import { apiErrorMessage } from '../lib/api';
import { useContactMutation } from '../hooks/useContent';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [sent, setSent] = useState(false);
  const contact = useContactMutation();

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
        title="Let's get your agent live"
        subtitle="Tell us about your business and we'll show you exactly what Voxa can automate for you."
      />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Talk to a human (ironically)</h2>
            <p className="mt-3 text-zinc-400">
              Our team replies within one business day. Prefer to move fast? Start your free trial and
              confident an agent in the meantime.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Email us</p>
                  <p className="text-sm text-zinc-400">hello@voxa.ai</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Our office</p>
                  <p className="text-sm text-zinc-400">548 Market Street, San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 size={28} />
                </span>
                <h3 className="font-display text-xl font-bold text-white">Message sent!</h3>
                <p className="mt-2 max-w-sm text-sm text-zinc-400">
                  Thanks for reaching out. We'll get back to you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField label="Name" required placeholder="Jane Doe" value={form.name} onChange={update('name')} />
                  <TextField label="Email" type="email" required placeholder="jane@company.com" value={form.email} onChange={update('email')} />
                </div>
                <TextField label="Company (optional)" placeholder="Acme Inc." value={form.company} onChange={update('company')} />
                <TextArea label="How can Voxa help?" required rows={5} placeholder="We get ~40 calls a day and miss half of them…" value={form.message} onChange={update('message')} />

                {contact.isError && (
                  <p className="text-sm text-red-400">{apiErrorMessage(contact.error)}</p>
                )}

                <Button type="submit" size="lg" className="w-full" disabled={contact.isPending}>
                  {contact.isPending ? 'Sending…' : 'Send message'}
                </Button>
              </form>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}