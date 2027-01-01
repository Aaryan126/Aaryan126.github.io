import { useState } from 'react'
import { checkClaim } from '../lib/claimCheck'

const EXAMPLES = ['worked at Univers', 'knows Docker', 'won 10 hackathons', 'has shipped AI to production']

const VERDICTS = {
  supported: 'Supported.',
  partial: 'Partly supported.',
  unsupported: 'No evidence.',
  unclear: 'Can’t check that.',
}

const REASONS = {
  negative: 'I can only look for evidence that something happened, so negative claims are out of reach.',
  empty: 'Name a skill, a place, a project or a result.',
}

function Verdict({ result }) {
  const { verdict, match, missing = [], reason } = result
  return (
    <div className={`pf-verdict pf-verdict--${verdict}`} role="status">
      <h3>{VERDICTS[verdict]}</h3>
      {reason && <p>{REASONS[reason]}</p>}
      {verdict !== 'supported' && missing.length > 0 && <p>I found nothing to back “{missing.join('”, “')}”.</p>}
      {match && <p>{verdict === 'unsupported' ? 'Closest line' : 'Source'}, {match.source}: {match.text}</p>}
    </div>
  )
}

export default function ClaimCheck() {
  const [claim, setClaim] = useState(EXAMPLES[0])
  const [result, setResult] = useState(() => checkClaim(EXAMPLES[0]))

  const submit = (event) => {
    event.preventDefault()
    setResult(checkClaim(claim))
  }

  const tryExample = (example) => {
    setClaim(example)
    setResult(checkClaim(example))
  }

  return (
    <section id="check" className="pf-check pf-tone-pale" aria-labelledby="claim-title">
      <div className="pf-shell pf-check__layout">
        <div>
          <h2 id="claim-title">Have a claim of your own?</h2>
          <p>Type something about me. The page searches my resume and results for proof and tells you if there isn’t any. It matches words and isn’t an LLM.</p>
        </div>
        <div>
          <form onSubmit={submit}>
            <label htmlFor="claim-input">Aaryan</label>
            <input id="claim-input" value={claim} maxLength={120} autoComplete="off" onChange={(event) => setClaim(event.target.value)} />
            <button type="submit" className="pf-button">Check</button>
          </form>
          <div className="pf-check__examples">
            {EXAMPLES.map((example) => <button key={example} type="button" onClick={() => tryExample(example)}>{example}</button>)}
          </div>
          <Verdict result={result} />
        </div>
      </div>
    </section>
  )
}
