import { useState, type FormEvent } from 'react'
import { Send, ShieldCheck } from 'lucide-react'
import { APPLICATIONS_OPEN, versions } from '../data'

export default function ApplicationForm() {
  const [sent, setSent] = useState(false)
  const [nickname, setNickname] = useState('')
  const [age, setAge] = useState('')
  const [version, setVersion] = useState(versions[0])
  const [accepted, setAccepted] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!APPLICATIONS_OPEN || !accepted || Number(age) < 13 || !nickname.trim()) return
    setSent(true)
  }

  return <div className="glass-panel">
    {!APPLICATIONS_OPEN ? <div className="notice">Հայտերի ընդունումն այս պահին փակ է։</div> :
      sent ? <div className="success-state"><ShieldCheck size={42} /><h3>Շնորհակալություն հայտի համար։</h3>
        <p>Սա կայքի ցուցադրական տարբերակն է․ հայտը դեռ չի պահպանվում սերվերում։</p>
        <button className="button button-ghost" onClick={() => setSent(false)}>Նոր հայտ</button></div> :
      <form onSubmit={submit} className="form-grid">
        <label className="field full"><span>Minecraft nickname</span>
          <input value={nickname} onChange={e => setNickname(e.target.value)} placeholder="Քո խաղային անունը" required maxLength={16} /></label>
        <label className="field"><span>Տարիք</span>
          <input type="number" min="13" max="99" value={age} onChange={e => setAge(e.target.value)} placeholder="13+" required /></label>
        <label className="field"><span>Minecraft տարբերակ</span>
          <select value={version} onChange={e => setVersion(e.target.value)}>{versions.map(v => <option key={v}>{v}</option>)}</select></label>
        <label className="check-row full"><input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} />
          <span>Համաձայն եմ թիմի կանոններին և հաստատում եմ, որ լրացրել եմ ճիշտ տվյալներ։</span></label>
        <button className="button button-primary full" disabled={!accepted}><Send size={17} /> ՈւՂԱՐԿԵԼ ՀԱՅՏԸ</button>
        <p className="form-footnote full">Նշում․ այս պահին սա միայն frontend ցուցադրություն է։ Հայտերի իրական պահպանումը կավելացվի backend-ի միացումից հետո։</p>
      </form>}
  </div>
}