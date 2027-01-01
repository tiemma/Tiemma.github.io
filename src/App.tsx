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
            I cofounded <CostGraph /> after years of working on infrastructure at Twilio and AWS.
          </Name>
          <p>
            I trained as an engineer, then studied law and business. Outside work it's boxing, rap, anime and Project Euler, in
            no order.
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
            One live map covers cloud, Kubernetes, GPUs, databases and SaaS, for engineers and their AI agents.
          </p>
          <p>Before that I worked at or with</p>
          <Companies />
          <p>
            At <Brand name="Twilio" icon={twilio} />, my team took on its own Kubernetes in the data centers and was ready for
            Black Friday with no downtime. I led the onboarding, then a small team that rebuilt power management across
            thousands of nodes and cut noise and manual work by over 90%.
          </p>
          <p>
            At <Brand name="Replex" icon={replex} />, we built the Kubernetes cost platform used by{' '}
            <Brand name="BMW" icon={bmw} /> and <Brand name="Vodafone" icon={vodafone} />, and{' '}
            <Brand name="Cisco" icon={cisco} /> later bought the company. I worked across product and engineering.
          </p>
          <p>
            I also helped with two big cloud moves: Twilio's email platform to <Brand name="AWS" icon={aws} />, and a{' '}
            <Brand name="Deimos" icon={deimos} /> client to <Brand name="Google Cloud" icon={googleCloud} />.
          </p>
          <p>
            Before and between those came embedded systems at GRIT Systems, private blockchain networks with{' '}
            <Brand name="Microsoft" icon={microsoft} /> at <Brand name="Interswitch" icon={interswitch} />, and helping{' '}
            <a href={LINKS.ipv6}>
              bring IPv6 to <Brand name="CloudWatch" icon={cloudwatch} /> metrics
            </a>
            . The rest is on my <Mention name="LinkedIn" icon={linkedin} url={LINKS.linkedin} />.
          </p>
        </section>
        <section className={styles.section}>
          <h2>Community</h2>
          <p>
            I started the <Brand name="Google Cloud" icon={googleCloud} /> community in Lagos and helped the{' '}
            <Brand name="Google" icon={google} /> communities there and at UNILAG grow. With{' '}
            <Brand name="Linux Lagos" icon={linux} />, thousands of people in Nigeria got into Linux.
          </p>
          <p>
            Some of them, and some of the engineers I mentored through <Brand name="Andela" icon={andela} />, are senior
            engineers and engineering leads today.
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
