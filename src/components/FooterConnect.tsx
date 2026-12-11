import { useStudio } from '@/components/StudioPreferences'
import { ArrowRight, Mail, Send } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { folders } from '@/lib/areas'
import { getSiteSettings } from '@/lib/cms/client'
import { useCms } from '@/lib/cms/useCms'
import { isValidEmail, leadsConfigured, submitLead, type LeadKind } from '@/lib/leads'
import { Button } from './ui/Button'
import { inputClasses, labelClasses } from './ui/field'
import { StudioSocials } from './StudioSocials'

const projectTypes = [
  { value: 'branding', pt: 'Branding', en: 'Branding' },
  { value: 'visual-identity', pt: 'Identidade visual', en: 'Visual identity' },
  { value: 'art-direction', pt: 'Direção de arte', en: 'Art direction' },
  { value: 'illustration', pt: 'Ilustração', en: 'Illustration' },
  { value: 'digital-design', pt: 'Web ou design de produto', en: 'Web or product design' },
  { value: 'social-media', pt: 'Pacote para redes sociais', en: 'Social media package' },
  { value: 'design-materials', pt: 'Materiais digitais, impressos ou embalagens', en: 'Digital, print or packaging materials' },
  { value: 'other', pt: 'Outro tipo de projeto', en: 'Another type of project' },
  { value: 'undecided', pt: 'Ainda estou definindo', en: 'I’m still deciding' },
] as const

export function FooterConnect() {
  const { en } = useStudio()
  const settings = useCms(getSiteSettings)

  return (<>
    <section id="newsletter-estudio" className="studio-section newsletter-invite" aria-labelledby="newsletter-title">
      <div className="site-shell">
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
    <section id="contato">
      <div className="site-shell">
        {settings.status === 'loading' ? <p role="status">{(en ? "Loading contact details…" : "Carregando contato…")}</p> : null}
        {settings.status === 'error' ? (
          <p role="alert">{(en ? "Could not load contact details. Please reload the page." : "Não foi possível carregar os contatos. Recarregue a página para tentar de novo.")}</p>
        ) : null}
        {settings.status === 'ready' ? (
          <>
            <section aria-labelledby="contact-title" className="scroll-mt-28">
              <div className="grid gap-[var(--column-gap)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
                <div>
                  <h2 id="contact-title" className={`max-w-lg font-display leading-[1.05] sm:text-6xl ${en ? 'text-[clamp(2.25rem,13.2vw,3rem)]' : 'text-[clamp(1.8rem,10.5vw,3rem)]'}`}>
                    {en ? 'Let’s make' : 'Vamos'}<br/>
                    {en ? 'something' : 'criar algo'}<br/>
                    <span className="contact-title-ending" data-inline={!en}>
                      {en ? 'amazing' : 'incrível'}{' '}
                      <em className="contact-sticker">
                        {en ? 'together?' : 'juntos?'}
                        <span aria-hidden="true">✦</span>
                      </em>
                    </span>
                  </h2>
                  <p className="mt-[var(--text-gap)] max-w-lg text-lg leading-relaxed">
                    {en ? 'Tell me what you want to create and what you hope to achieve. Share whatever you know at this stage.' : 'Me conte o que você quer criar e qual resultado espera. Pode começar com o que já tem em mente.'}
                  </p>
                  <div className="mt-[var(--section-gap)] max-w-lg">
                    <h3 className="font-display text-xl">{en ? 'What happens after you send it?' : 'O que acontece depois do envio?'}</h3>
                    <p className="mt-2 leading-relaxed">
                      {en
                        ? 'I read your request and reply by email to talk through your idea. We agree on the scope, timeline and budget before work starts.'
                        : 'Leio seu pedido e respondo por e-mail para conversarmos sobre a ideia. Antes de começar, alinhamos o que será feito, o prazo e o investimento.'}
                    </p>
                  </div>
                  <div className="mt-[var(--section-gap)]">
                    <p className="text-base font-semibold">{en ? 'Prefer email?' : 'Prefere e-mail?'}</p>
                    <a href={`mailto:${settings.data.email}`} className="mt-1.5 inline-flex max-w-full items-center gap-2 break-all text-lg font-bold underline underline-offset-4">
                      <Mail aria-hidden size={20} className="shrink-0" /> {settings.data.email}
                    </a>
                  </div>
                </div>
                <LeadForm kind="project-inquiry" />
              </div>
            </section>

          </>
        ) : null}
      </div>
    </section>
    {settings.data && <StudioSocials socials={settings.data.socials}/>}
  </>)
}

export function LeadForm({ kind }: { kind: LeadKind }) {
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
    const projectType = String(data.get('projectType') ?? '')
    const deadline = String(data.get('deadline') ?? '').trim()
    const reference = String(data.get('reference') ?? '').trim()
    const budget = String(data.get('budget') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const consent = data.get('consent') === 'on'
    const validProject = !project || (name && message && projectTypes.some(type => type.value === projectType))
    if (!isValidEmail(email) || !consent || !validProject) {
      setError((en ? "Complete the required fields, check your email and give consent." : "Preencha os campos obrigatórios, confira o e-mail e autorize o envio."))
      return
    }
    setSending(true)
    setError('')
    const result = await submitLead({
      kind,
      email,
      consent,
      ...(project ? { name, message } : {}),
      meta: project
        ? {
            source: 'contact',
            projectType,
            ...(deadline ? { deadline } : {}),
            ...(reference ? { reference } : {}),
            ...(budget ? { budget } : {}),
          }
        : { source: 'newsletter' },
    })
    setSending(false)
    if (result.ok) {
      setSent(true)
      form.reset()
    } else {
      const message = project
        ? (en ? "You can also reach the studio by email." : "Você também pode falar com o estúdio por e-mail.")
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
    <form onSubmit={submit} aria-label={project ? (en ? "Project inquiry" : "Contar meu projeto") : (en ? "Subscribe to the newsletter" : "Assinar newsletter")} className="rounded-2xl border-[3px] border-ink bg-cream p-[var(--card-space)] text-ink shadow-brutal">
      {sent ? (
        <div role="status">
          <h3 className="font-display text-2xl">{project ? (en ? "Project request received." : "Pedido de projeto recebido.") : (en ? "Subscription request received." : "Inscrição recebida pelo serviço.")}</h3>
          <p className="mt-3 leading-relaxed">{project ? (en ? "I’ll reply to the email you provided so we can talk through your project." : "Vou responder no e-mail que você informou para conversarmos sobre o projeto.") : (en ? "Check your inbox for any further steps." : "Confira sua caixa de entrada para eventuais próximos passos.")}</p>
          <Button variant="butter" className="mt-5" onClick={() => setSent(false)}>{project ? (en ? "Send another message" : "Enviar outra mensagem") : (en ? "Register another email" : "Cadastrar outro e-mail")}</Button>
        </div>
      ) : (
        <>
          <div className={project ? 'grid grid-cols-1 gap-4' : undefined}>
            {project && (
              <div className="min-w-0">
                <label htmlFor={`${id}-name`} className={labelClasses}>{en ? 'Your name' : 'Seu nome'}</label>
                <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={120} className={inputClasses}/>
              </div>
            )}
            <div className="min-w-0">
              <label htmlFor={`${id}-email`} className={labelClasses}>{en ? 'Your email' : 'Seu e-mail'}</label>
              <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} className={inputClasses}/>
            </div>
          </div>
          {project && (
            <>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor={`${id}-project-type`} className={labelClasses}>{en ? 'Project type' : 'Tipo de projeto'}</label>
                  <select id={`${id}-project-type`} name="projectType" defaultValue="" required className={inputClasses}>
                    <option value="" disabled>{en ? 'Choose an option' : 'Selecione uma opção'}</option>
                    {projectTypes.map(type => (
                      <option key={type.value} value={type.value}>{en ? type.en : type.pt}</option>
                    ))}
                  </select>
                </div>
                <div className="min-w-0">
                  <label htmlFor={`${id}-deadline`} className={labelClasses}>
                    {en ? 'Timeline' : 'Prazo'} <span className="font-normal">{en ? '(optional)' : '(opcional)'}</span>
                  </label>
                  <input id={`${id}-deadline`} name="deadline" maxLength={120} className={inputClasses}
                    placeholder={en ? 'e.g. launch in June' : 'Ex.: lançamento em junho'}/>
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor={`${id}-message`} className={labelClasses}>{en ? 'Tell me about your project' : 'Conte sobre seu projeto'}</label>
                <p id={`${id}-message-hint`} className="mb-2 text-sm">
                  {en ? 'What do you want to create, who is it for and what should it achieve?' : 'O que você quer criar, para quem e com qual objetivo?'}
                </p>
                <textarea id={`${id}-message`} name="message" aria-describedby={`${id}-message-hint`} required maxLength={5000} rows={3} className={inputClasses}/>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor={`${id}-reference`} className={labelClasses}>
                    {en ? 'Site or social profile' : 'Site ou rede social'} <span className="font-normal">{en ? '(optional)' : '(opcional)'}</span>
                  </label>
                  <input id={`${id}-reference`} name="reference" maxLength={300} className={inputClasses}
                    placeholder={en ? 'Link or @handle' : 'Link ou @perfil'}/>
                </div>
                <div className="min-w-0">
                  <label htmlFor={`${id}-budget`} className={labelClasses}>
                    {en ? 'Estimated budget' : 'Investimento previsto'} <span className="font-normal">{en ? '(optional)' : '(opcional)'}</span>
                  </label>
                  <input id={`${id}-budget`} name="budget" maxLength={120} className={inputClasses}
                    placeholder={en ? 'Amount or range' : 'Valor ou faixa'}/>
                </div>
              </div>
            </>
          )}
          <label className="mt-5 flex items-start gap-3 text-sm leading-relaxed">
            <input name="consent" type="checkbox" required className="mt-1 size-5 shrink-0 accent-ink" />
            <span>{project ? (en ? "I agree to the use of these details to respond to my project inquiry." : "Autorizo o uso destes dados para responder ao meu pedido de projeto.") : (en ? "I agree to receive updates and packs by email. I can ask to unsubscribe at any time." : "Quero receber novidades e packs por e-mail. Posso solicitar a saída da lista a qualquer momento.")}</span>
          </label>
          {!leadsConfigured ? <p className="mt-4 text-sm font-semibold">{project
            ? (en ? "Online submissions are currently unavailable. You can reach the studio by email." : "O envio está indisponível. Você pode falar com o estúdio por e-mail.")
            : (en ? "Subscriptions are currently unavailable." : "As inscrições estão indisponíveis no momento.")}</p> : null}
          {error ? <p role="alert" className="mt-4 text-sm font-bold">{error}</p> : null}
          <Button type="submit" disabled={sending || !leadsConfigured} className="mt-5 w-full" variant={project ? 'pink' : 'pistachio'}>
            <Send aria-hidden size={18} /> {sending ? (en ? "Sending…" : "Enviando…") : project ? (en ? "Send project inquiry" : "Enviar meu projeto") : (en ? "Subscribe" : "Entrar na lista")}
          </Button>
        </>
      )}
    </form>
  )
}
