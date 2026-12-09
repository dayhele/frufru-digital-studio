import { useStudio } from '@/components/StudioPreferences'
import { ArrowRight, Mail, Send } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { folders } from '@/lib/areas'
import { getSiteSettings } from '@/lib/cms/client'
import { useCms } from '@/lib/cms/useCms'
import { isValidEmail, leadsConfigured, submitLead } from '@/lib/leads'
import { Button } from './ui/Button'
import { inputClasses, labelClasses } from './ui/field'
import { StudioSocials } from './StudioSocials'

export function FooterConnect() {
  const { en } = useStudio()
  const settings = useCms(getSiteSettings)

  return (<>
    <section id="contato" className="border-t-[3px] border-ink bg-cream px-4 pb-8 pt-20 sm:px-6 lg:pt-28">
      <div className="mx-auto max-w-6xl">
        {settings.status === 'loading' ? <p role="status">{(en ? "Loading contact details…" : "Carregando contato…")}</p> : null}
        {settings.status === 'error' ? (
          <p role="alert">{(en ? "Could not load contact details. Please reload the page." : "Não foi possível carregar os contatos. Recarregue a página para tentar de novo.")}</p>
        ) : null}
        {settings.status === 'ready' ? (
          <>
            <section aria-labelledby="contact-title" className="scroll-mt-28">
              <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
                <div>
                  <h2 id="contact-title" className="max-w-lg font-display text-5xl leading-[1.05] sm:text-6xl">
                    {(en ? "Shall we shape your next idea?" : "vamos dar forma à sua próxima ideia?")}
                  </h2>
                  <p className="mt-5 max-w-lg text-lg leading-relaxed">
                    {(en ? "Tell me about your idea, where your brand is now and your timeline." : "Conte o que você quer criar, o momento da sua marca e os prazos. A conversa começa por aqui.")}
                  </p>
                  <a href={`mailto:${settings.data.email}`} className="mt-6 inline-flex max-w-full items-center gap-2 break-all text-lg font-bold underline underline-offset-4">
                    <Mail aria-hidden size={20} className="shrink-0" /> {settings.data.email}
                  </a>
                </div>
                <LeadForm kind="project-inquiry" contactEmail={settings.data.email} />
              </div>
            </section>

          </>
        ) : null}
      </div>
    </section>
    <section id="newsletter-estudio" className="studio-section newsletter-invite" aria-labelledby="newsletter-title">
      <div>
        <span className="newsletter-invite-mark" aria-hidden="true"><Mail size={30}/></span>
        <div>
          <h2 id="newsletter-title">{en ? 'Letters from FruFru' : 'Cartas do FruFru'}</h2>
          <p>{en
            ? 'Notes from the studio and early access to texture and mockup packs, straight to your inbox.'
            : 'Novidades do estúdio e acesso antecipado aos packs de texturas e mockups, direto na sua caixa de entrada.'}</p>
        </div>
        <Link className="file-action" to={folders[1].href + '#assinar'}>
          {en ? 'Subscribe to the newsletter' : 'Assinar a newsletter'} <ArrowRight size={17} aria-hidden="true"/>
        </Link>
      </div>
    </section>
    {settings.data && <StudioSocials socials={settings.data.socials}/>}
  </>)
}

type LeadFormProps = { kind: 'newsletter' } | { kind: 'project-inquiry'; contactEmail: string }

export function LeadForm(props: LeadFormProps) {
  const { kind } = props
  const { en } = useStudio()
  const id = useId()
  const project = kind === 'project-inquiry'
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const data = new FormData(form)
    const email = String(data.get('email') ?? '').trim()
    const name = String(data.get('name') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const consent = data.get('consent') === 'on'
    if (!isValidEmail(email) || !consent || (project && (!name || !message))) {
      setError((en ? "Complete the required fields, check your email and give consent." : "Preencha os campos obrigatórios, confira o e-mail e autorize o envio."))
      return
    }
    setSending(true)
    setError('')
    const result = await submitLead({ kind, email, consent, ...(project ? { name, message } : {}), meta: { source: project ? 'contact' : 'newsletter' } })
    setSending(false)
    if (result.ok) {
      setSent(true)
      form.reset()
    } else {
      const message = project
        ? (en ? "You can also reach the studio by email below." : "Você também pode falar com o estúdio pelo e-mail abaixo.")
        : ''
      const reason = result.reason === 'not-configured'
        ? (en ? "Sending is currently unavailable." : "O envio está indisponível no momento.")
        : result.reason === 'network'
          ? (en ? "Connection failed. Your entries are still here. Try again." : "Não foi possível conectar ao serviço. Seus dados continuam aqui. Tente novamente.")
          : (en ? "The service declined your submission. Check your entries and try again." : "O serviço não aceitou o envio. Confira os dados e tente novamente.")
      setError(message ? reason + ' ' + message : reason)
    }
  }

  return (
    <form onSubmit={submit} aria-label={project ? (en ? "Project inquiry" : "Contar meu projeto") : (en ? "Subscribe to the newsletter" : "Assinar newsletter")} className="rounded-2xl border-[3px] border-ink bg-cream p-5 text-ink shadow-brutal sm:p-6">
      {sent ? (
        <div role="status">
          <h3 className="font-display text-2xl">{project ? (en ? "Your message was received." : "Mensagem recebida pelo serviço.") : (en ? "Subscription request received." : "Inscrição recebida pelo serviço.")}</h3>
          <p className="mt-3 leading-relaxed">{project ? (en ? "Thank you for sharing your idea. The studio will get in touch." : "Obrigado por contar sua ideia. Aguarde o contato do estúdio.") : (en ? "Check your inbox for any further steps." : "Confira sua caixa de entrada para eventuais próximos passos.")}</p>
          <Button variant="butter" className="mt-5" onClick={() => setSent(false)}>{project ? (en ? "Send another message" : "Enviar outra mensagem") : (en ? "Register another email" : "Cadastrar outro e-mail")}</Button>
        </div>
      ) : (
        <>
          {project ? (
            <div className="mb-4">
              <label htmlFor={`${id}-name`} className={labelClasses}>{(en ? "Your name" : "Seu nome")}</label>
              <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={120} className={inputClasses} />
            </div>
          ) : null}
          <label htmlFor={`${id}-email`} className={labelClasses}>{(en ? "Your email" : "Seu e-mail")}</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} className={inputClasses} />
          {project ? (
            <div className="mt-4">
              <label htmlFor={`${id}-message`} className={labelClasses}>{(en ? "What shall we create?" : "O que vamos criar?")}</label>
              <textarea id={`${id}-message`} name="message" required maxLength={5000} rows={4} className={inputClasses} />
            </div>
          ) : null}
          <label className="mt-5 flex items-start gap-3 text-sm leading-relaxed">
            <input name="consent" type="checkbox" required className="mt-1 size-5 shrink-0 accent-ink" />
            <span>{project ? (en ? "I agree to the use of these details to respond to my project inquiry." : "Autorizo o uso destes dados para responder ao meu pedido de projeto.") : (en ? "I agree to receive updates and packs by email. I can ask to unsubscribe at any time." : "Quero receber novidades e packs por e-mail. Posso solicitar a saída da lista a qualquer momento.")}</span>
          </label>
          {!leadsConfigured ? <p className="mt-4 text-sm font-semibold">{project
            ? (en ? "Online submissions are currently unavailable. You can reach the studio by email below." : "O envio está indisponível. Você pode falar com o estúdio pelo e-mail abaixo.")
            : (en ? "Subscriptions are currently unavailable." : "As inscrições estão indisponíveis no momento.")}</p> : null}
          {error ? <p role="alert" className="mt-4 text-sm font-bold">{error}</p> : null}
          <Button type="submit" disabled={sending || !leadsConfigured} className="mt-5 w-full" variant={project ? 'pink' : 'pistachio'}>
            <Send aria-hidden size={18} /> {sending ? (en ? "Sending…" : "Enviando…") : project ? (en ? "Send project inquiry" : "Enviar meu projeto") : (en ? "Subscribe" : "Entrar na lista")}
          </Button>
        </>
      )}
      {props.kind === 'project-inquiry' && (
        <a href={`mailto:${props.contactEmail}`} className="mt-5 block break-all text-sm font-bold underline underline-offset-4">{(en ? "Prefer email?" : "Prefere e-mail?")} {props.contactEmail}</a>
      )}
    </form>
  )
}
