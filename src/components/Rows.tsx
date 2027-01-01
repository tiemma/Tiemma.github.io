import styles from './Rows.module.css'

interface Row {
  name: string
  about?: string
  url?: string
  end?: string
}

export function Rows({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      <ul role="list">
        {rows.map(({ name, about, url, end }) => (
          <li key={name}>
            <span className={styles.name}>{url ? <a href={url}>{name}</a> : name}</span>
            {about && <span className={styles.about}>{about}</span>}
            {end && <span className={styles.end}>{end}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}
