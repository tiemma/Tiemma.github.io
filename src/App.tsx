import styles from './App.module.css'
import costgraph from './assets/costgraph.svg'
import linkedin from './assets/linkedin.svg'
import logo from './assets/logo.png'
import bmw from './assets/bmw.svg'
import microsoft from './assets/microsoft.svg'
import vodafone from './assets/vodafone.svg'
import portrait from './assets/machiavelli.jpg'
import { Companies } from './components/Companies'
import { Euler } from './components/Euler'
import { Rows } from './components/Rows'
import { DEGREES, LINKS, PROJECTS, WRITING } from './content/profile'

export function App() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <img className={styles.portrait} src={portrait} alt="Portrait of Niccolo Machiavelli" width="176" height="176" />
        <img src={logo} alt="BakMan! The best nick I've got" width="404" height="404" />
        <nav aria-label="Main">
          <a href={LINKS.blog}>Blog</a>
          <a href={LINKS.github}>GitHub</a>
          <a href={LINKS.linkedin}>LinkedIn</a>
          <a href={`mailto:${LINKS.email}`}>Email</a>
        </nav>
      </header>

      <main>
        <section className={styles.intro}>
          <h1>Emmanuel Bakare</h1>
          <p>
            Most people call me Bakman. I cofounded <CostGraph />. Before that, I worked on infrastructure at Twilio
            and AWS.
          </p>
          <p>
            I studied engineering, law and business. Outside work I box, rap, watch anime, and solve Project Euler in
            order.
          </p>
        </section>

        <Euler />

        <section className={styles.work} id="work" tabIndex={-1}>
          <h2>Work</h2>
          <p>
            <CostGraph /> is the verification layer for infrastructure.
          </p>
          <p>Before that I worked at or with</p>
          <Companies />
          <p>
            At Twilio I worked on the data centers. I led the onboarding that got my team running its own Kubernetes there,
            and spent a year leading a small team that rebuilt how we managed power across thousands of nodes.
          </p>
          <p>
            At Replex I worked on both product and engineering, building the Kubernetes cost and governance platform used by
            companies like <Brand name="BMW" icon={bmw} /> and <Brand name="Vodafone" icon={vodafone} />. Cisco later acquired
            the company.
          </p>
          <p>
            I've also helped with cloud migrations: Twilio's email platform to AWS, and a client at Deimos from its own servers
            to Google Cloud.
          </p>
          <p>
            Other highlights are embedded systems at GRIT Systems, blockchain engineering for private networks with{' '}
            <Brand name="Microsoft" icon={microsoft} />{' '}
            at Interswitch, and helping to <a href={LINKS.ipv6}>bring IPv6 to CloudWatch metrics</a> globally, amongst other things you can piece
            together from my <Mention name="LinkedIn" icon={linkedin} url={LINKS.linkedin} />.
          </p>
        </section>
        <Rows title="Open source" rows={PROJECTS} />
        <Rows title="Writing" rows={WRITING} />
        <Rows title="Studied" rows={DEGREES} />

        <section className={styles.contact}>
          <h2>Say hello</h2>
          <p>
            Write to <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>, or find me on <a href={LINKS.x}>X</a>.
          </p>
        </section>
      </main>
    </div>
  )
}

function CostGraph() {
  return <Mention name="CostGraph" icon={costgraph} url={LINKS.costgraph} />
}

function Mention({ name, icon, url }: { name: string; icon: string; url: string }) {
  return (
    <a className={styles.mention} href={url}>
      <img src={icon} alt="" width="16" height="16" />
      {name}
    </a>
  )
}

function Brand({ name, icon }: { name: string; icon: string }) {
  return (
    <span className={styles.mention}>
      <img src={icon} alt="" width="16" height="16" />
      {name}
    </span>
  )
}
