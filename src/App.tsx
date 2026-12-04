import { ArrowDown, ArrowUpRight, BookOpen, Gamepad2, Shield, Sparkles, Users } from 'lucide-react'
import Header from './components/Header'
import Snowfall from './components/Snowfall'
import SectionTitle from './components/SectionTitle'
import ApplicationForm from './components/ApplicationForm'
import { discordInvite, features } from './data'

export default function App() {
  return <div className="app-shell">
    <Snowfall />
    <Header />
    <main>
      <section className="hero-section" id="home">
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
        <div className="hero-content">
          <span className="hero-kicker"><Sparkles size={14} /> MINECRAFT COMMUNITY <Sparkles size={14} /></span>
          <h1>TORRENTO<br /><span>TEAM</span></h1>
          <p>Միացիր մեր Minecraft թիմին, դարձիր համայնքի մի մասը և ստեղծիր նոր ձմեռային արկածներ մեզ հետ։</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#apply">ԴԻՄԵԼ ԹԻՄԻՆ <ArrowUpRight size={18} /></a>
            <a className="button button-ghost" href="#features">ԲԱՑԱՀԱՅՏԵԼ <ArrowDown size={17} /></a>
          </div>
          <div className="hero-pill"><span className="pulse-dot" /> ՁՄԵՌԱՅԻՆ ԱՇԽԱՐՀ · ՆՈՐ ՀՆԱՐԱՎՈՐՈՒԹՅՈՒՆՆԵՐ</div>
        </div>
        <div className="hero-cube" aria-hidden="true">❄</div>
      </section>

      <section className="content-section" id="features">
        <SectionTitle eyebrow="ՄԵՐ ՀԱՄԱՅՆՔԸ" title="Մեկ թիմ։ Մեկ նպատակ։" subtitle="Մի վայր՝ Minecraft-ի սիրահարների, թիմային աշխատանքի և նոր ընկերությունների համար։" />
        <div className="feature-grid">{features.map((item, i) => <article className="feature-card" key={item.title}>
          <span className="feature-icon">{item.icon}</span><span className="card-number">0{i + 1}</span>
          <h3>{item.title}</h3><p>{item.description}</p>
        </article>)}</div>
      </section>

      <section className="content-section apply-section" id="apply">
        <SectionTitle eyebrow="ՔԱՅԼ ԱՌԱՋ" title="Դիմիր մեր թիմին" subtitle="Լրացրու հայտը և ծանոթացիր TorrentoTeam համայնքին։" />
        <ApplicationForm />
      </section>

      <section className="content-section info-section" id="info">
        <SectionTitle eyebrow="INFORMATION" title="Թիմի տեղեկություններ" subtitle="Այստեղ կհայտնվեն թիմի նորություններն ու հայտերի կարգավիճակը։" />
        <div className="info-grid">
          <article className="info-card"><BookOpen /><h3>Հայտերի կարգավիճակ</h3><p>Հայտերի իրական կարգավիճակի դիտումը կաշխատի backend-ի միացումից հետո։</p><span className="status-label">ՑՈՒՑԱԴՐԱԿԱՆ ՏԱՐԲԵՐԱԿ</span></article>
          <article className="info-card"><Users /><h3>Համայնք</h3><p>Միացիր մեր Discord համայնքին՝ նորություններին հետևելու համար։</p><a href={discordInvite} target="_blank" rel="noreferrer">Discord <ArrowUpRight size={15} /></a></article>
          <article className="info-card"><Shield /><h3>Անվտանգություն</h3><p>Մուտքի, անձնական պրոֆիլի և ադմին կառավարման գործառույթները կավելացվեն backend-ով։</p></article>
        </div>
      </section>

      <section className="content-section profile-section" id="profile">
        <SectionTitle eyebrow="PLAYER AREA" title="Քո պրոֆիլը" subtitle="Անհատական պրոֆիլի համակարգը դեռ մշակման փուլում է։" />
        <div className="profile-card"><div className="avatar-placeholder"><Gamepad2 size={34} /></div><div><h3>Խաղացողի պրոֆիլ</h3><p>Գրանցումն ու մուտքը կակտիվանան անվտանգ backend-ի միացումից հետո։</p></div><span className="coming-soon">ՇՈՒՏՈՎ</span></div>
      </section>
    </main>
    <footer className="site-footer"><div className="footer-brand">❄ TORRENTO TEAM</div><p>Ստեղծված է Minecraft համայնքի համար · Winter Edition</p><span>© {new Date().getFullYear()} TorrentoTeam. Բոլոր իրավունքները պաշտպանված են։</span></footer>
  </div>
}