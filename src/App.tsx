import styles from './App.module.css'
import costgraph from './assets/costgraph.svg'
import linkedin from './assets/linkedin.svg'
import logo from './assets/logo.png'
import portrait from './assets/machiavelli.jpg'
import andela from './assets/marks/andela.svg'
import aws from './assets/marks/aws.svg'
import bmw from './assets/marks/bmw.svg'
import cisco from './assets/marks/cisco.svg'
import cloudwatch from './assets/marks/cloudwatch.svg'
import deimos from './assets/marks/deimos.svg'
import google from './assets/marks/google.svg'
import googleCloud from './assets/marks/google-cloud.svg'
import interswitch from './assets/marks/interswitch.svg'
import linux from './assets/marks/linux.svg'
import microsoft from './assets/marks/microsoft.svg'
import replex from './assets/marks/replex.png'
import twilio from './assets/marks/twilio.svg'
import vodafone from './assets/marks/vodafone.svg'
import { Companies } from './components/Companies'
import { Euler } from './components/Euler'
import { Name } from './components/Name'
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
          <Name>
            I cofounded <CostGraph />. Before that, I worked on infrastructure at Twilio and AWS.
          </Name>
          <p>
            I studied engineering, law and business. Outside work I box, rap, watch anime, and solve Project Euler in
            order.
          </p>
        </section>

        <Euler />

        <section className={styles.work} id="work" tabIndex={-1}>
          <h2>Work</h2>
          <p>
            <CostGraph /> is the verification layer for infrastructure. It finds what changed, what's at risk and what's idle,
            explains who owns it and what breaks if you touch it, opens the fix, then proves it worked.
          </p>
          <p>
            One live map covers cloud, Kubernetes, GPUs, databases and SaaS, for engineers and their AI agents. Data centers
            use it to price and monitor their hardware, and to plan migrations.
          </p>
          <p>Before that I worked at or with</p>
          <Companies />
          <p>
            At <Brand name="Twilio" icon={twilio} /> I got my team running its own Kubernetes in the data centers, then spent a
            year leading a small team on power management across thousands of nodes.
          </p>
          <p>
            At <Brand name="Replex" icon={replex} /> I did product and engineering on a Kubernetes cost platform used by{' '}
            <Brand name="BMW" icon={bmw} /> and <Brand name="Vodafone" icon={vodafone} />, later acquired by{' '}
            <Brand name="Cisco" icon={cisco} />.
          </p>
          <p>
            I've also helped move Twilio's email platform to <Brand name="AWS" icon={aws} />, and a client at{' '}
            <Brand name="Deimos" icon={deimos} /> to <Brand name="Google Cloud" icon={googleCloud} />.
          </p>
          <p>
            Other highlights are embedded systems at GRIT Systems, private blockchain networks with{' '}
            <Brand name="Microsoft" icon={microsoft} /> at <Brand name="Interswitch" icon={interswitch} />, and helping{' '}
            <a href={LINKS.ipv6}>
              bring IPv6 to <Brand name="CloudWatch" icon={cloudwatch} /> metrics
            </a>
            . You can piece together the rest from my <Mention name="LinkedIn" icon={linkedin} url={LINKS.linkedin} />.
          </p>
        </section>
        <section className={styles.section}>
          <h2>Community</h2>
          <p>
            I started the <Brand name="Google Cloud" icon={googleCloud} /> community in Lagos, helped grow the{' '}
            <Brand name="Google" icon={google} /> communities in Lagos and at UNILAG, and helped thousands of people in Nigeria
            get into <Brand name="Linux" icon={linux} />.
          </p>
          <p>
            Fellows from Linux Lagos and the Google programs, and people I mentored through{' '}
            <Brand name="Andela" icon={andela} />, have gone on to become senior engineers, engineering leads and more.
          </p>
        </section>
        <Rows title="Open source" rows={PROJECTS} />
        <Rows title="Writing" rows={WRITING} />
        <Rows title="Studied" rows={DEGREES} />

        <section className={styles.section}>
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
