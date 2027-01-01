import aws from '../assets/companies/aws.svg'
import clipboard from '../assets/companies/clipboard.svg'
import deimos from '../assets/companies/deimos.svg'
import goldmanSachs from '../assets/companies/goldman-sachs.svg'
import interswitch from '../assets/companies/interswitch.svg'
import iqube from '../assets/companies/iqube.png'
import kubermatic from '../assets/companies/kubermatic.svg'
import replex from '../assets/companies/replex.png'
import revyl from '../assets/companies/revyl.svg'
import twilio from '../assets/companies/twilio.svg'
import styles from './Companies.module.css'

const COMPANIES = [
  { name: 'Twilio', logo: twilio, height: 29 },
  { name: 'Amazon Web Services', logo: aws, height: 34 },
  { name: 'Goldman Sachs', logo: goldmanSachs, height: 46 },
  { name: 'Kubermatic', logo: kubermatic, height: 20 },
  { name: 'Clipboard Health', logo: clipboard, height: 24 },
  { name: 'Revyl', logo: revyl, height: 20 },
  { name: 'Replex', logo: replex, height: 25 },
  { name: 'Interswitch', logo: interswitch, height: 23 },
  { name: 'Deimos', logo: deimos, height: 11 },
  { name: 'iQube Labs', logo: iqube, height: 25 },
  { name: 'GRIT Systems' },
]

export function Companies() {
  return (
    <ul className={styles.companies} role="list">
      {COMPANIES.map(({ name, logo, height }) => (
        <li key={name}>{logo ? <img src={logo} alt={name} loading="lazy" style={{ height }} /> : name}</li>
      ))}
    </ul>
  )
}
