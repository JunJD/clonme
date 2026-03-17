import type { Metadata } from 'next'
import Link from 'next/link'

import { Footer } from '@/components/Footer'

import styles from './page.module.css'

export const revalidate = 10

export const metadata: Metadata = {
  title: 'clonme',
  description:
    '一个 AI-native 的 home page。通过 Agent 窗口、长期记忆和个人 GEO，持续逼近一个越来越像你的数字人。'
}

const capabilityCards = [
  {
    title: 'Agent Window',
    body: '首页首先应该进入对话，而不是文档树。数字人是入口，不是附属挂件。'
  },
  {
    title: 'Memory Core',
    body: '知识、记忆、便签、历史判断会被持续整理，成为长期服务于个体的记忆层。'
  },
  {
    title: 'Personal GEO',
    body: '个人 GEO 作为 sub-agent 提供给更高层 Agent 使用，让你被理解、被调用、被验证。'
  }
]

const principles = [
  '所有数据库都首先为这个个体服务。',
  '网站不是简历，而是一个持续成长的数字自我。',
  '每天的目标是让它更像自己，而不是更像模板。'
]

export default function HomePage() {
  return (
    <main className={styles.page}>
      <div className={styles.orbitA} />
      <div className={styles.orbitB} />

      <div className={styles.shell}>
        <header className={styles.topbar}>
          <div className={styles.brandBlock}>
            <span className={styles.brand}>clonme</span>
            <span className={styles.brandMeta}>
              AI-native blog / digital self OS
            </span>
          </div>

          <nav className={styles.nav}>
            <Link href='/notes'>Notes</Link>
          </nav>
        </header>

        <section className={styles.hero}>
          <p className={styles.kicker}>A living version of you</p>
          <h1 className={styles.title}>
            让首页先成为你的 Home，
            <br />
            再让数字人替你继续生长。
          </h1>
          <p className={styles.lead}>
            clonme 不是把 Notion 放到线上，而是把你这个人组织成一个可被人、
            Agent 与 AI 搜索系统理解的持续存在。
          </p>

          <div className={styles.actions}>
            <Link href='/notes' className={styles.primaryAction}>
              进入 Notes
            </Link>
            <a href='#architecture' className={styles.secondaryAction}>
              查看结构
            </a>
          </div>
        </section>

        <section className={styles.cardGrid} aria-label='Core capabilities'>
          {capabilityCards.map((card, index) => (
            <article key={card.title} className={styles.card}>
              <div className={styles.cardIndex}>0{index + 1}</div>
              <h2>{card.title}</h2>
              <p>{card.body}</p>
            </article>
          ))}
        </section>

        <section id='architecture' className={styles.statement}>
          <div className={styles.statementLabel}>Core statement</div>
          <p>
            个人网站在 AI 时代不应该只是“展示我是谁”，而应该成为人格、记忆、
            能力、接口与证据的统一入口。
          </p>
        </section>

        <section className={styles.principlesSection}>
          <div>
            <p className={styles.sectionEyebrow}>Design principles</p>
            <h2 className={styles.sectionTitle}>一个真正服务于“自己”的系统</h2>
          </div>

          <div className={styles.principlesList}>
            {principles.map((item) => (
              <div key={item} className={styles.principleItem}>
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className={styles.quotePanel}>
          <p>我们每天的目标，就是让它越来越像自己，让自己永存于世间。</p>
        </section>

        <Footer />
      </div>
    </main>
  )
}
