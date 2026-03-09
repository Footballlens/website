'use client'

import { useState, useEffect, useCallback } from 'react'
import { THEMES, getCatColor, type ThemeName, type Theme } from '@/lib/themes'
import { T, type Lang } from '@/lib/translations'
import {
  BREAKING_NEWS, ARTICLES, LIVE_MATCHES,
  TRANSFERS, LEAGUE_TABLE, FACTS, CLUBS, NATIONS,
} from '@/lib/data'

// ─── PREFS (cookieless personalization via localStorage) ───────
function usePrefs() {
  const [prefs, setPrefsState] = useState<{ clubs: string[]; nation: string }>({ clubs: [], nation: '' })
  useEffect(() => {
    try {
      const saved = localStorage.getItem('tfl_prefs')
      if (saved) setPrefsState(JSON.parse(saved))
    } catch {}
  }, [])
  const setPrefs = useCallback((p: { clubs: string[]; nation: string }) => {
    setPrefsState(p)
    try { localStorage.setItem('tfl_prefs', JSON.stringify(p)) } catch {}
  }, [])
  return { prefs, setPrefs }
}

function useTheme() {
  const [themeName, setThemeNameState] = useState<ThemeName>('dark')
  useEffect(() => {
    try {
      const saved = localStorage.getItem('tfl_theme') as ThemeName
      if (saved && THEMES[saved]) setThemeNameState(saved)
    } catch {}
  }, [])
  const setThemeName = (name: ThemeName) => {
    setThemeNameState(name)
    try { localStorage.setItem('tfl_theme', name) } catch {}
  }
  return { themeName, setThemeName, theme: THEMES[themeName] }
}

// ─── BREAKING TICKER ───────────────────────────────────────────
function Ticker({ lang, th }: { lang: Lang; th: Theme }) {
  const news = BREAKING_NEWS[lang]
  const t = T[lang]
  return (
    <div style={{ background: th.tickerBg, padding: '8px 0', overflow: 'hidden', flexShrink: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ background: '#000', color: '#fff', fontFamily: "'Bebas Neue',sans-serif", fontSize: 11, letterSpacing: 3, padding: '3px 16px', whiteSpace: 'nowrap', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: '#FF3D71', animation: 'blink 1s ease infinite' }} />
          {t.breaking}
        </div>
        <div style={{ overflow: 'hidden', flex: 1, maskImage: 'linear-gradient(90deg,transparent,black 3%,black 97%,transparent)' }}>
          <div className="animate-ticker" style={{ display: 'flex', whiteSpace: 'nowrap', color: '#fff', fontSize: 12, fontWeight: 700, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Barlow Condensed',sans-serif" }}>
            {[...news, ...news].map((n, i) => (
              <span key={i} style={{ padding: '0 40px' }}>{n}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── NEWS CARD ─────────────────────────────────────────────────
function NewsCard({ article, th, lang, featured = false }: { article: any; th: Theme; lang: Lang; featured?: boolean }) {
  const [hovered, setHovered] = useState(false)
  const t = T[lang]
  const cc = getCatColor(article.cat, th.accent)
  const xText = encodeURIComponent((article.xPost || article.title) + ' — thefootballlens.com')
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: th.cardBg,
        border: `1px solid ${hovered ? cc + '55' : th.border}`,
        borderRadius: featured ? 16 : 12,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.3s',
        transform: hovered ? 'translateY(-5px) scale(1.01)' : 'none',
        boxShadow: hovered ? `0 20px 50px rgba(0,0,0,0.45), 0 0 0 1px ${cc}22` : 'none',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/9', flexShrink: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.img} alt={article.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', transform: hovered ? 'scale(1.07)' : 'scale(1)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.75),transparent 55%)' }} />
        <div style={{ position: 'absolute', top: 10, left: lang === 'ar' ? 'auto' : 10, right: lang === 'ar' ? 10 : 'auto', display: 'flex', gap: 5 }}>
          <span style={{ background: cc, color: cc === '#FFD700' ? '#000' : '#fff', fontSize: 9, fontWeight: 900, padding: '3px 8px', borderRadius: 4, letterSpacing: 0.5 }}>{article.cat}</span>
          {article.hot && <span style={{ background: 'rgba(0,0,0,0.8)', color: '#FF3D71', fontSize: 9, fontWeight: 900, padding: '3px 8px', borderRadius: 4 }}>🔥</span>}
        </div>
        {/* Lens score */}
        <div style={{ position: 'absolute', bottom: 8, right: lang === 'ar' ? 'auto' : 8, left: lang === 'ar' ? 8 : 'auto', background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)', borderRadius: 6, padding: '2px 7px', display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ color: cc, fontSize: 8, fontWeight: 900 }}>◈</span>
          <span style={{ color: '#fff', fontSize: 10, fontWeight: 900, fontFamily: 'monospace' }}>{article.lensScore}</span>
        </div>
      </div>
      <div style={{ padding: featured ? '16px 18px 18px' : '12px 14px 14px', display: 'flex', flexDirection: 'column', flex: 1, textAlign: lang === 'ar' ? 'right' : 'left' }}>
        <h3 style={{ color: th.text, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Barlow Condensed',sans-serif", fontSize: featured ? 20 : 15, fontWeight: lang === 'ar' ? 800 : 700, lineHeight: 1.25, marginBottom: 8, flex: 1 }}>{article.title}</h3>
        {featured && <p style={{ color: th.muted, fontSize: 12, lineHeight: 1.65, marginBottom: 10 }}>{article.summary}</p>}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginTop: 'auto' }}>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <span style={{ color: th.muted, fontSize: 10 }}>{article.time}</span>
            <span style={{ color: th.faint }}>•</span>
            <span style={{ color: cc, fontSize: 10 }}>👁 {article.views}</span>
          </div>
          <a
            href={`https://twitter.com/intent/tweet?text=${xText}`}
            target="_blank" rel="noreferrer"
            onClick={e => e.stopPropagation()}
            style={{ color: '#1DA1F2', fontSize: 10, textDecoration: 'none', padding: '3px 8px', borderRadius: 10, border: '1px solid rgba(29,161,242,0.3)', transition: 'background 0.2s' }}
          >𝕏 {t.tweetThis}</a>
        </div>
      </div>
    </div>
  )
}

// ─── HERO CARD ─────────────────────────────────────────────────
function HeroCard({ article, th, lang }: { article: any; th: Theme; lang: Lang }) {
  const [hovered, setHovered] = useState(false)
  const t = T[lang]
  const cc = getCatColor(article.cat, th.accent)
  const xText = encodeURIComponent((article.xPost || article.title) + ' — thefootballlens.com')
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ position: 'relative', height: 460, borderRadius: 20, overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.3s', transform: hovered ? 'scale(1.005)' : 'scale(1)' }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={article.img} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s', transform: hovered ? 'scale(1.04)' : 'scale(1)' }} />
      <div style={{ position: 'absolute', inset: 0, background: th.heroOverlay }} />
      {/* Lens score */}
      <div style={{ position: 'absolute', top: 18, right: lang === 'ar' ? 'auto' : 18, left: lang === 'ar' ? 18 : 'auto', background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(12px)', border: `1px solid ${cc}44`, borderRadius: 10, padding: '6px 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ color: cc, fontSize: 9, fontWeight: 900, letterSpacing: 1 }}>LENS</span>
        <span style={{ color: '#fff', fontSize: 16, fontWeight: 900, fontFamily: 'monospace' }}>{article.lensScore}</span>
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '28px 28px 24px', textAlign: lang === 'ar' ? 'right' : 'left' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 10, justifyContent: lang === 'ar' ? 'flex-end' : 'flex-start' }}>
          <span style={{ background: cc, color: cc === '#FFD700' ? '#000' : '#fff', fontSize: 10, fontWeight: 900, padding: '3px 10px', borderRadius: 4, letterSpacing: 1 }}>{article.cat}</span>
          {article.hot && <span style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', color: '#FF3D71', fontSize: 10, fontWeight: 900, padding: '3px 10px', borderRadius: 4 }}>🔥 HOT</span>}
        </div>
        <h2 style={{ color: '#fff', fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Bebas Neue',sans-serif", fontSize: lang === 'ar' ? 26 : 36, fontWeight: lang === 'ar' ? 900 : 400, letterSpacing: lang === 'ar' ? 0 : 1, lineHeight: 1.15, marginBottom: 10, maxWidth: 600 }}>{article.title}</h2>
        <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: 13, lineHeight: 1.65, marginBottom: 14, maxWidth: 520 }}>{article.summary?.slice(0, 160)}...</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', justifyContent: lang === 'ar' ? 'flex-end' : 'flex-start' }}>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>{article.time} • {article.readTime}</span>
          <a
            href={`https://twitter.com/intent/tweet?text=${xText}`}
            target="_blank" rel="noreferrer"
            style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '7px 16px', borderRadius: 20, fontSize: 11, fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6, transition: 'background 0.2s' }}
          >𝕏 {t.tweetThis}</a>
        </div>
      </div>
    </div>
  )
}

// ─── MATCH CARD ────────────────────────────────────────────────
function MatchCard({ m, th, lang }: { m: any; th: Theme; lang: Lang }) {
  const [pulse, setPulse] = useState(false)
  const [hovered, setHovered] = useState(false)
  const t = T[lang]
  useEffect(() => {
    if (m.status === 'live') {
      const i = setInterval(() => setPulse(p => !p), 1300)
      return () => clearInterval(i)
    }
  }, [m.status])
  const isLive = m.status === 'live'
  const isDone = m.status === 'finished'
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: th.cardBg, border: `1px solid ${isLive ? th.accent + '55' : th.border}`,
        borderRadius: 12, padding: '14px 16px', cursor: 'pointer',
        transition: 'all 0.25s', position: 'relative', overflow: 'hidden',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? '0 16px 40px rgba(0,0,0,0.4)' : 'none',
        minWidth: 190, flexShrink: 0,
      }}
    >
      {isLive && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${th.accent},${th.accent2})`, animation: 'shimmer 2s ease infinite' }} />}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontSize: 9, color: th.muted, letterSpacing: 1, fontFamily: 'monospace', background: th.faint, padding: '2px 8px', borderRadius: 10 }}>{m.league}</span>
        {isLive && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: th.accent2, boxShadow: pulse ? `0 0 10px ${th.accent2}` : 'none', transition: 'box-shadow 0.3s' }} />
            <span style={{ color: th.accent2, fontSize: 10, fontWeight: 800 }}>{m.min}{t.min}</span>
          </div>
        )}
        {isDone && <span style={{ color: '#4ade80', fontSize: 9, fontWeight: 800, letterSpacing: 1 }}>FT</span>}
        {m.status === 'upcoming' && <span style={{ color: th.accent3, fontSize: 10, fontWeight: 700 }}>{m.time}</span>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: th.text, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Barlow Condensed',sans-serif" }}>{m.hs}</div>
          <div style={{ fontSize: 9, color: th.muted, marginTop: 2 }}>{m.home}</div>
        </div>
        <div style={{ background: isLive ? `${th.accent}15` : th.faint, border: `1px solid ${isLive ? th.accent + '33' : th.border}`, borderRadius: 10, padding: '7px 14px', textAlign: 'center', minWidth: 64 }}>
          {m.status === 'upcoming'
            ? <span style={{ color: th.muted, fontSize: 15, fontWeight: 900 }}>vs</span>
            : <span style={{ color: th.text, fontSize: 22, fontWeight: 900, fontFamily: 'monospace' }}>{m.hg}-{m.ag}</span>
          }
        </div>
        <div style={{ flex: 1, textAlign: 'right' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: th.text, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Barlow Condensed',sans-serif" }}>{m.as}</div>
          <div style={{ fontSize: 9, color: th.muted, marginTop: 2 }}>{m.away}</div>
        </div>
      </div>
      {isLive && m.stats && (
        <div style={{ marginTop: 10, paddingTop: 8, borderTop: `1px solid ${th.border}` }}>
          {(['poss', 'shots'] as const).map(k => (
            <div key={k} style={{ marginBottom: 5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: th.muted, marginBottom: 2 }}>
                <span style={{ fontWeight: 700, color: th.text }}>{m.stats[k][0]}{k === 'poss' ? '%' : ''}</span>
                <span style={{ letterSpacing: 0.5 }}>{k.toUpperCase()}</span>
                <span style={{ fontWeight: 700, color: th.text }}>{m.stats[k][1]}{k === 'poss' ? '%' : ''}</span>
              </div>
              <div style={{ height: 3, borderRadius: 2, background: th.faint, display: 'flex', overflow: 'hidden' }}>
                <div style={{ width: `${m.stats[k][0] / (m.stats[k][0] + m.stats[k][1]) * 100}%`, background: th.accent }} />
                <div style={{ flex: 1, background: th.accent2 }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── TRANSFER ROW ──────────────────────────────────────────────
function TransferRow({ tr, th, lang }: { tr: any; th: Theme; lang: Lang }) {
  const [hovered, setHovered] = useState(false)
  const t = T[lang]
  const isConf = tr.status === 'confirmed'
  const pc = tr.prob >= 80 ? '#4ade80' : tr.prob >= 50 ? '#FFD700' : '#f87171'
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
        background: th.cardBg, borderRadius: 10, marginBottom: 8, cursor: 'pointer',
        border: `1px solid ${hovered ? (isConf ? '#4ade8044' : '#FFD70044') : th.border}`,
        transition: 'all 0.2s', textAlign: lang === 'ar' ? 'right' : 'left',
        position: 'relative', overflow: 'hidden',
        transform: hovered ? `translateX(${lang === 'ar' ? '-' : ''}3px)` : 'none',
      }}
    >
      <div style={{ width: 3, position: 'absolute', top: 0, bottom: 0, left: lang === 'ar' ? 'auto' : 0, right: lang === 'ar' ? 0 : 'auto', background: isConf ? '#4ade80' : '#FFD700', borderRadius: 2 }} />
      <div style={{ flex: 1, paddingLeft: lang === 'ar' ? 0 : 4, paddingRight: lang === 'ar' ? 4 : 0 }}>
        <div style={{ color: th.text, fontWeight: 800, fontSize: 13, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Barlow Condensed',sans-serif" }}>{tr.player}</div>
        <div style={{ fontSize: 10, marginTop: 2, color: th.muted }}>
          <span style={{ color: th.accent2 }}>{tr.from}</span>
          <span style={{ margin: '0 8px', color: th.faint }}>→</span>
          <span style={{ color: '#4ade80' }}>{tr.to}</span>
        </div>
        <div style={{ fontSize: 9, color: th.muted, marginTop: 2 }}>📰 {tr.source}</div>
      </div>
      {!isConf && (
        <div style={{ minWidth: 76, textAlign: 'center' }}>
          <div style={{ fontSize: 9, color: th.muted, marginBottom: 3, letterSpacing: 0.5 }}>PROB</div>
          <div style={{ height: 5, background: th.faint, borderRadius: 3, overflow: 'hidden', marginBottom: 3 }}>
            <div style={{ width: `${tr.prob}%`, height: '100%', background: pc, transition: 'width 1.2s ease', borderRadius: 3 }} />
          </div>
          <div style={{ fontSize: 13, fontWeight: 900, color: pc, fontFamily: 'monospace' }}>{tr.prob}%</div>
        </div>
      )}
      <div style={{ textAlign: 'center', minWidth: 60 }}>
        <div style={{ color: th.accent3, fontWeight: 900, fontSize: 12, fontFamily: 'monospace' }}>{tr.fee}</div>
        <div style={{ fontSize: 9, color: th.muted, marginTop: 2 }}>{tr.date}</div>
      </div>
      <span style={{ background: isConf ? 'rgba(74,222,128,0.12)' : 'rgba(255,215,0,0.12)', color: isConf ? '#4ade80' : '#FFD700', fontSize: 8, fontWeight: 900, padding: '3px 8px', borderRadius: 4, letterSpacing: 0.5, whiteSpace: 'nowrap' }}>
        {isConf ? t.confirmed : t.rumor}
      </span>
    </div>
  )
}

// ─── PERSONALIZE MODAL ─────────────────────────────────────────
function PersonalizeModal({ th, lang, prefs, setPrefs, onClose }: { th: Theme; lang: Lang; prefs: any; setPrefs: any; onClose: () => void }) {
  const t = T[lang]
  const clubs = CLUBS[lang]
  const nations = NATIONS[lang]
  const [localClubs, setLocalClubs] = useState<string[]>(prefs.clubs || [])
  const [localNation, setLocalNation] = useState(prefs.nation || '')
  const toggle = (arr: string[], setArr: (v: string[]) => void, val: string) =>
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val])
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(14px)', zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div className="animate-fadeUp" style={{ background: th.surface, border: `1px solid ${th.accent}44`, borderRadius: 20, padding: 28, maxWidth: 540, width: '100%', maxHeight: '90vh', overflowY: 'auto', textAlign: lang === 'ar' ? 'right' : 'left' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <h2 style={{ fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Bebas Neue',sans-serif", fontSize: 24, letterSpacing: lang === 'ar' ? 0 : 2, color: th.text }}>{t.personalize}</h2>
            <div style={{ color: th.muted, fontSize: 11, marginTop: 3 }}>🔒 {t.noSignIn} · Saved on your device</div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: th.muted, fontSize: 24, cursor: 'pointer', lineHeight: 1 }}>×</button>
        </div>
        <div style={{ marginBottom: 20 }}>
          <div style={{ color: th.accent, fontSize: 11, fontWeight: 800, letterSpacing: 1, marginBottom: 10 }}>🌍 {t.yourNation}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {nations.map(n => (
              <button key={n} onClick={() => setLocalNation((v: string) => v === n ? '' : n)} style={{ background: localNation === n ? `${th.accent}22` : th.faint, border: `1px solid ${localNation === n ? th.accent : th.border}`, color: localNation === n ? th.accent : th.muted, padding: '5px 10px', borderRadius: 20, cursor: 'pointer', fontSize: 11, fontFamily: 'inherit', transition: 'all 0.2s' }}>{n}</button>
            ))}
          </div>
        </div>
        <div style={{ marginBottom: 24 }}>
          <div style={{ color: th.accent, fontSize: 11, fontWeight: 800, letterSpacing: 1, marginBottom: 10 }}>⭐ {t.yourClubs} ({localClubs.length})</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {clubs.map(c => (
              <button key={c} onClick={() => toggle(localClubs, setLocalClubs, c)} style={{ background: localClubs.includes(c) ? `${th.accent}22` : th.faint, border: `1px solid ${localClubs.includes(c) ? th.accent : th.border}`, color: localClubs.includes(c) ? th.accent : th.muted, padding: '6px 12px', borderRadius: 20, cursor: 'pointer', fontSize: 11, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : 'inherit', fontWeight: 700, transition: 'all 0.2s' }}>
                {localClubs.includes(c) ? '✓ ' : ''}{c}
              </button>
            ))}
          </div>
        </div>
        <button onClick={() => { setPrefs({ clubs: localClubs, nation: localNation }); onClose() }} style={{ width: '100%', background: `linear-gradient(90deg,${th.accent},${th.accent2})`, border: 'none', color: '#000', padding: 12, borderRadius: 10, cursor: 'pointer', fontWeight: 900, fontSize: 14, fontFamily: 'inherit' }}>
          ✓ {t.savePrefs}
        </button>
      </div>
    </div>
  )
}

// ─── POLL WIDGET ───────────────────────────────────────────────
function PollWidget({ th, lang }: { th: Theme; lang: Lang }) {
  const t = T[lang]
  const polls = { en: { q: 'Who wins UCL 2026?', opts: ['Real Madrid', 'Man City', 'Arsenal', 'Bayern'], votes: [38, 29, 22, 11] }, ar: { q: 'من يفوز بدوري الأبطال 2026؟', opts: ['ريال مدريد', 'مان سيتي', 'أرسنال', 'بايرن'], votes: [38, 29, 22, 11] } }
  const poll = polls[lang]
  const [votes, setVotes] = useState([...poll.votes])
  const [voted, setVoted] = useState<number | null>(null)
  const total = votes.reduce((a, b) => a + b, 0)
  return (
    <div style={{ background: `linear-gradient(135deg,${th.accent}12,${th.accent2}08)`, border: `1px solid ${th.accent}33`, borderRadius: 14, padding: 18 }}>
      <div style={{ color: th.accent, fontSize: 10, fontWeight: 900, letterSpacing: 1, marginBottom: 10 }}>🗳 {t.poll}</div>
      <p style={{ color: th.text, fontWeight: 800, fontSize: 14, marginBottom: 14, lineHeight: 1.3, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Barlow Condensed',sans-serif", textAlign: lang === 'ar' ? 'right' : 'left' }}>{poll.q}</p>
      {poll.opts.map((opt, i) => {
        const pct = Math.round(votes[i] / total * 100)
        const isWin = votes[i] === Math.max(...votes)
        return (
          <div key={i} onClick={() => { if (voted === null) { const v = [...votes]; v[i]++; setVotes(v); setVoted(i) } }} style={{ position: 'relative', marginBottom: 8, borderRadius: 8, overflow: 'hidden', border: `1px solid ${voted === i ? th.accent : th.border}`, cursor: voted === null ? 'pointer' : 'default', transition: 'border-color 0.2s' }}>
            {voted !== null && <div style={{ position: 'absolute', inset: 0, width: `${pct}%`, background: isWin ? `${th.accent}20` : th.faint, transition: 'width 0.7s ease' }} />}
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', padding: '9px 12px' }}>
              <span style={{ color: th.text, fontSize: 12, fontWeight: 700, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : 'inherit' }}>{opt}</span>
              {voted !== null && <span style={{ color: isWin ? th.accent : th.muted, fontWeight: 900, fontSize: 12 }}>{pct}%</span>}
            </div>
          </div>
        )
      })}
      <div style={{ fontSize: 10, color: th.muted, marginTop: 6, textAlign: 'center' }}>{total.toLocaleString()} votes</div>
    </div>
  )
}

// ─── FACT CAROUSEL ─────────────────────────────────────────────
function FactCarousel({ th, lang }: { th: Theme; lang: Lang }) {
  const t = T[lang]
  const facts = FACTS[lang]
  const [i, setI] = useState(0)
  useEffect(() => {
    const x = setInterval(() => setI(p => (p + 1) % facts.length), 7000)
    return () => clearInterval(x)
  }, [facts.length])
  const xText = encodeURIComponent(`💡 Did you know? ${facts[i]} — thefootballlens.com via @ThefootballLens`)
  return (
    <div style={{ background: th.cardBg, border: `1px solid ${th.border}`, borderRadius: 14, padding: 18, cursor: 'pointer' }} onClick={() => setI(p => (p + 1) % facts.length)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ color: th.accent3, fontSize: 10, fontWeight: 900, letterSpacing: 1 }}>💡 {t.didYouKnow}</span>
        <a href={`https://twitter.com/intent/tweet?text=${xText}`} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={{ color: '#1DA1F2', fontSize: 10, fontWeight: 700, textDecoration: 'none', padding: '3px 8px', borderRadius: 8, background: 'rgba(29,161,242,0.12)' }}>𝕏</a>
      </div>
      <p style={{ color: th.text, fontSize: 13, lineHeight: 1.65, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : 'inherit', textAlign: lang === 'ar' ? 'right' : 'left' }}>{facts[i]}</p>
      <div style={{ display: 'flex', gap: 5, marginTop: 12, justifyContent: 'center' }}>
        {facts.map((_, j) => <div key={j} style={{ height: 3, borderRadius: 2, background: j === i ? th.accent : th.faint, width: j === i ? 24 : 8, transition: 'all 0.4s' }} />)}
      </div>
    </div>
  )
}

// ─── NEWSLETTER ────────────────────────────────────────────────
function Newsletter({ th, lang }: { th: Theme; lang: Lang }) {
  const t = T[lang]
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <div style={{ background: `linear-gradient(135deg,${th.accent2}15,${th.accent}10)`, border: `1px solid ${th.accent}33`, borderRadius: 14, padding: 18 }}>
      <div style={{ color: th.accent2, fontSize: 10, fontWeight: 900, letterSpacing: 1, marginBottom: 6 }}>✉️ {t.newsletter}</div>
      <p style={{ color: th.muted, fontSize: 12, marginBottom: 12, lineHeight: 1.5, textAlign: lang === 'ar' ? 'right' : 'left' }}>{t.newsletterSub}</p>
      {done
        ? <div style={{ color: '#4ade80', fontWeight: 800, textAlign: 'center', padding: 8 }}>✓ Subscribed to The Football Lens Daily!</div>
        : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder={t.yourEmail} style={{ background: th.surface, border: `1px solid ${th.border}`, color: th.text, padding: '9px 12px', borderRadius: 8, fontSize: 12, outline: 'none', fontFamily: 'inherit', textAlign: lang === 'ar' ? 'right' : 'left' }} />
            <button onClick={() => email && setDone(true)} style={{ background: `linear-gradient(90deg,${th.accent2},${th.accent})`, border: 'none', color: '#fff', padding: 10, borderRadius: 8, cursor: 'pointer', fontWeight: 900, fontSize: 12, fontFamily: 'inherit' }}>{t.subscribe}</button>
          </div>
        )
      }
    </div>
  )
}

// ─── AD SLOT ───────────────────────────────────────────────────
function AdSlot({ th, label, h = 90 }: { th: Theme; label: string; h?: number }) {
  return (
    <div style={{ background: th.faint, border: `1px dashed ${th.border}`, borderRadius: 10, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', marginBottom: 24 }}>
      <div style={{ position: 'absolute', top: 5, right: 8, color: th.muted, fontSize: 8, letterSpacing: 1 }}>AD</div>
      <div style={{ color: th.border, fontSize: 11 }}>[{label}]</div>
    </div>
  )
}

// ─── SECTION LABEL ─────────────────────────────────────────────
function SectionLabel({ title, accent, lang, action }: { title: string; accent: string; lang: Lang; action?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 4, height: 28, background: accent, borderRadius: 2 }} />
        <h2 style={{ fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Bebas Neue',sans-serif", fontSize: lang === 'ar' ? 20 : 26, letterSpacing: lang === 'ar' ? 0 : 2, color: '#fff', whiteSpace: 'nowrap' }}>{title}</h2>
      </div>
      {action}
    </div>
  )
}

// ─── X SECTION ─────────────────────────────────────────────────
function XSection({ th, lang }: { th: Theme; lang: Lang }) {
  const t = T[lang]
  const xPosts = {
    en: [
      { id: 1, handle: '@ThefootballLens', time: '2m', likes: '4.2K', rt: '891', text: "HISTORY. 🔥 Haaland breaks Shearer's ALL-TIME Premier League record. 261 goals. Football has a new king 👑 #Haaland #ManCity", type: 'breaking' },
      { id: 2, handle: '@ThefootballLens', time: '18m', likes: '2.1K', rt: '445', text: 'Wirtz medical confirmed for Tuesday. €120M. The deal that changes the Premier League 🔵⚡ #Wirtz #ManCity', type: 'transfer' },
      { id: 3, handle: '@ThefootballLens_AR', time: '1h', likes: '1.8K', rt: '367', text: '🔴 ريال مدريد 2-1 ليفربول | الدقيقة 67 فينيسيوس يضيف الثاني! مباشر 👀 #دوري_الأبطال', type: 'live' },
      { id: 4, handle: '@ThefootballLens', time: '3h', likes: '5.6K', rt: '1.2K', text: 'Thread: 10 tactical reasons Guardiola is the greatest manager in football history 🧵👇 #ManCity #Tactics', type: 'thread' },
    ],
    ar: [
      { id: 1, handle: '@ThefootballLens', time: 'منذ 2 د', likes: '4.2 ألف', rt: '891', text: 'التاريخ يُكتب الآن 🔥 هولاند يحطم رقم شيرر. 261 هدفاً. للكرة القدم ملك جديد 👑 #هولاند #مان_سيتي', type: 'breaking' },
      { id: 2, handle: '@ThefootballLens', time: 'منذ 18 د', likes: '2.1 ألف', rt: '445', text: 'الفحص الطبي لفيرتز الثلاثاء. 120 مليون يورو. الصفقة التي ستغيّر الدوري الإنجليزي 🔵⚡ #فيرتز #مان_سيتي', type: 'transfer' },
      { id: 3, handle: '@ThefootballLens_AR', time: 'منذ ساعة', likes: '1.8 ألف', rt: '367', text: '🔴 ريال مدريد 2-1 ليفربول | الدقيقة 67 فينيسيوس يضيف الثاني! 👀 #دوري_الأبطال', type: 'live' },
      { id: 4, handle: '@ThefootballLens_AR', time: 'منذ 3 س', likes: '5.6 ألف', rt: '1.2 ألف', text: 'Thread: 10 أسباب تجعل غوارديولا أعظم مدرب في التاريخ 🧵👇 #مان_سيتي #تكتيك', type: 'thread' },
    ],
  }
  const typeColors: Record<string, string> = { breaking: '#FF3D71', transfer: '#FFD700', live: '#00E5FF', thread: '#a78bfa' }
  const posts = xPosts[lang]
  return (
    <section style={{ margin: '40px 0', padding: '28px 24px', background: `linear-gradient(135deg,${th.accent}12,${th.accent2}08)`, border: `1px solid ${th.border}`, borderRadius: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>
          <h2 style={{ fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Bebas Neue',sans-serif", fontSize: 26, letterSpacing: lang === 'ar' ? 0 : 3, color: th.text, marginBottom: 4 }}>🐦 {lang === 'en' ? 'The Football Lens on 𝕏' : 'ذا فوتبول لينز على 𝕏'}</h2>
          <p style={{ color: th.muted, fontSize: 12 }}>{lang === 'en' ? 'Follow us for real-time updates, hot takes & breaking news' : 'تابعنا للحصول على التحديثات الفورية والتحليلات والأخبار العاجلة'}</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[{ h: 'ThefootballLens', l: 'EN' }, { h: 'ThefootballLens_AR', l: 'عربي' }].map(({ h, l }) => (
            <a key={h} href={`https://twitter.com/${h}`} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#1DA1F2', color: '#fff', padding: '8px 16px', borderRadius: 20, textDecoration: 'none', fontWeight: 800, fontSize: 11, transition: 'all 0.2s' }}>𝕏 {t.followOnX} ({l})</a>
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 12 }}>
        {posts.map(p => {
          const tc = typeColors[p.type] || th.accent
          return (
            <div key={p.id} style={{ background: th.cardBg, border: `1px solid ${th.border}`, borderRadius: 12, padding: 14, cursor: 'pointer', transition: 'all 0.2s' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: `linear-gradient(135deg,${tc},${th.accent})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 900, fontSize: 13 }}>𝕏</div>
                <div style={{ flex: 1, textAlign: lang === 'ar' ? 'right' : 'left' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                    <span style={{ color: th.accent, fontSize: 10, fontWeight: 800 }}>{p.handle}</span>
                    <span style={{ color: th.muted, fontSize: 9 }}>{p.time}</span>
                  </div>
                  <p style={{ color: th.text, fontSize: 12, lineHeight: 1.55, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : 'inherit' }}>{p.text}</p>
                  <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                    <span style={{ color: th.muted, fontSize: 10 }}>❤️ {p.likes}</span>
                    <span style={{ color: th.muted, fontSize: 10 }}>🔄 {p.rt}</span>
                    <span style={{ color: tc, fontSize: 8, fontWeight: 800, padding: '2px 6px', background: `${tc}15`, borderRadius: 4, letterSpacing: 0.5 }}>{p.type.toUpperCase()}</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════
export default function FootballLensApp() {
  const [lang, setLang] = useState<Lang>('en')
  const { themeName, setThemeName, theme: th } = useTheme()
  const { prefs, setPrefs } = usePrefs()
  const [page, setPage] = useState('home')
  const [showPersonalize, setShowPersonalize] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [catFilter, setCatFilter] = useState('all')
  const [liveTab, setLiveTab] = useState<'live' | 'results' | 'upcoming'>('live')
  const [transferTab, setTransferTab] = useState<'all' | 'confirmed' | 'rumors'>('all')
  const t = T[lang]
  const articles = ARTICLES[lang]
  const transfers = TRANSFERS[lang]
  const liveMatches = LIVE_MATCHES

  // Sort articles: personalized clubs first
  const sortedArticles = [...articles].sort((a, b) => {
    const aM = prefs.clubs?.some(c => (a as any).tags?.some((tag: string) => tag.toLowerCase().includes(c.toLowerCase()))) ? 1 : 0
    const bM = prefs.clubs?.some(c => (b as any).tags?.some((tag: string) => tag.toLowerCase().includes(c.toLowerCase()))) ? 1 : 0
    return bM - aM
  })

  const catMap: Record<string, string[]> = {
    breaking: ['BREAKING', 'عاجل'], match: ['MATCH', 'مباريات'],
    transfer: ['TRANSFER', 'انتقالات'], analysis: ['ANALYSIS', 'تحليل'],
    injury: ['INJURY', 'إصابة'], culture: ['CULTURE', 'ثقافة'],
    history: ['HISTORY', 'تاريخ'], interview: ['INTERVIEW', 'مقابلة'],
  }
  const filtered = catFilter === 'all' ? sortedArticles : sortedArticles.filter(a => (catMap[catFilter] || []).includes((a as any).cat))

  const shown = liveTab === 'live' ? liveMatches.filter(m => m.status === 'live')
    : liveTab === 'results' ? liveMatches.filter(m => m.status === 'finished')
    : liveMatches.filter(m => m.status === 'upcoming')

  const shownTransfers = transferTab === 'all' ? transfers
    : transferTab === 'confirmed' ? transfers.filter(tr => tr.status === 'confirmed')
    : transfers.filter(tr => tr.status === 'rumor')

  const leagueTable = LEAGUE_TABLE[lang]

  return (
    <div style={{ minHeight: '100vh', background: th.bg, color: th.text, fontFamily: lang === 'ar' ? "'Cairo','Segoe UI',sans-serif" : "'Barlow','Helvetica Neue',sans-serif", direction: t.dir }}>

      {/* ── UTILITY BAR ── */}
      <div style={{ background: '#000', borderBottom: `1px solid ${th.border}`, padding: '5px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        {/* Theme switcher */}
        <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
          <span style={{ fontSize: 9, color: th.muted, letterSpacing: 1 }}>{t.themes}:</span>
          {(Object.entries(THEMES) as [ThemeName, typeof THEMES[ThemeName]][]).map(([k, v]) => (
            <button key={k} onClick={() => setThemeName(k)} title={k} style={{ width: 24, height: 24, borderRadius: 6, background: v.bg, border: themeName === k ? `2px solid ${th.accent}` : `1px solid ${th.border}`, cursor: 'pointer', fontSize: 11, transition: 'all 0.2s' }}>{v.icon}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {[{ h: 'ThefootballLens', l: 'EN' }, { h: 'ThefootballLens_AR', l: 'عربي' }].map(({ h, l }) => (
            <a key={h} href={`https://twitter.com/${h}`} target="_blank" rel="noreferrer" style={{ background: 'rgba(29,161,242,0.12)', border: '1px solid rgba(29,161,242,0.25)', color: '#1DA1F2', padding: '3px 10px', borderRadius: 6, fontSize: 10, fontWeight: 800, textDecoration: 'none' }}>𝕏 @{h.length > 16 ? 'TFL_AR' : h} ({l})</a>
          ))}
          <div style={{ width: 1, height: 16, background: th.border }} />
          <button onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')} style={{ background: `${th.accent}22`, border: `1px solid ${th.accent}44`, color: th.accent, padding: '3px 12px', borderRadius: 6, cursor: 'pointer', fontWeight: 900, fontSize: 11, letterSpacing: 1, fontFamily: 'inherit', transition: 'all 0.2s' }}>
            {lang === 'en' ? '🇸🇦 عربي' : '🇬🇧 EN'}
          </button>
        </div>
      </div>

      {/* ── HEADER ── */}
      <header style={{ background: th.navBg, borderBottom: `2px solid ${th.navBorder}`, padding: '0 20px', position: 'sticky', top: 0, zIndex: 1000, backdropFilter: 'blur(24px)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 16, height: 60 }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0, cursor: 'pointer' }} onClick={() => setPage('home')}>
            <div className="animate-glow" style={{ width: 38, height: 38, background: `linear-gradient(135deg,${th.accent},${th.accent2})`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚽</div>
            <div>
              <div style={{ fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Bebas Neue',sans-serif", fontSize: lang === 'ar' ? 17 : 20, letterSpacing: lang === 'ar' ? 0.5 : 2.5, color: th.text, fontWeight: lang === 'ar' ? 900 : 400, lineHeight: 1.1 }}>{t.siteName}</div>
              <div style={{ fontSize: 8, color: th.accent, letterSpacing: 1, fontWeight: 700, opacity: 0.85 }}>{t.tagline.toUpperCase()}</div>
            </div>
          </div>
          {/* Nav */}
          <nav style={{ display: 'flex', gap: 1, flex: 1, justifyContent: 'center', overflowX: 'auto' }}>
            {(Object.entries(t.nav) as [string, string][]).map(([key, label]) => (
              <button key={key} onClick={() => setPage(key)} style={{ background: page === key ? `${th.accent}15` : 'none', border: 'none', color: page === key ? th.accent : th.muted, padding: '6px 11px', borderRadius: 6, cursor: 'pointer', fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: lang === 'ar' ? 12 : 14, letterSpacing: 0.2, transition: 'all 0.2s', whiteSpace: 'nowrap', borderBottom: page === key ? `2px solid ${th.accent}` : '2px solid transparent' }}>{label}</button>
            ))}
          </nav>
          {/* Actions */}
          <div style={{ display: 'flex', gap: 7, alignItems: 'center', flexShrink: 0 }}>
            <button onClick={() => setShowPersonalize(true)} style={{ background: `${th.accent}15`, border: `1px solid ${th.accent}33`, color: th.accent, padding: '6px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 11, fontWeight: 800, fontFamily: 'inherit', whiteSpace: 'nowrap', transition: 'all 0.2s' }}>⭐ {t.personalize}</button>
            {searchOpen
              ? <input autoFocus placeholder={t.search} style={{ background: th.surface, border: `1px solid ${th.accent}44`, color: th.text, padding: '6px 12px', borderRadius: 8, fontSize: 12, outline: 'none', width: 180, fontFamily: 'inherit' }} onBlur={() => setSearchOpen(false)} />
              : <button onClick={() => setSearchOpen(true)} style={{ background: th.surface, border: `1px solid ${th.border}`, color: th.muted, width: 34, height: 34, borderRadius: 8, cursor: 'pointer', fontSize: 14 }}>🔍</button>
            }
            <button onClick={() => setNotifOpen(!notifOpen)} style={{ position: 'relative', background: th.surface, border: `1px solid ${th.border}`, color: th.muted, width: 34, height: 34, borderRadius: 8, cursor: 'pointer', fontSize: 14 }}>
              🔔
              <div style={{ position: 'absolute', top: -3, right: -3, width: 14, height: 14, background: th.accent2, borderRadius: '50%', fontSize: 8, fontWeight: 900, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>3</div>
            </button>
          </div>
        </div>
      </header>

      {/* Notification panel */}
      {notifOpen && (
        <div className="animate-slideDown" style={{ position: 'fixed', top: 68, right: 16, width: 300, background: th.surface, border: `1px solid ${th.border}`, borderRadius: 14, boxShadow: '0 20px 60px rgba(0,0,0,0.5)', zIndex: 2000, overflow: 'hidden' }}>
          <div style={{ padding: '12px 16px', borderBottom: `1px solid ${th.border}`, display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 800, color: th.text, fontSize: 13 }}>🔔 Notifications</span>
            <button onClick={() => setNotifOpen(false)} style={{ background: 'none', border: 'none', color: th.muted, cursor: 'pointer', fontSize: 20 }}>×</button>
          </div>
          {[
            { msg: '⚽ GOAL! Real Madrid 2-1 Liverpool | Vinícius 67\'', time: '2m', hot: true },
            { msg: '🔴 Wirtz medical confirmed – Man City', time: '8m', hot: true },
            { msg: '🚑 Bellingham update – 6 weeks out confirmed', time: '45m', hot: false },
          ].map((n, i) => (
            <div key={i} style={{ padding: '11px 16px', borderBottom: `1px solid ${th.border}`, background: n.hot ? `${th.accent}08` : 'transparent', cursor: 'pointer', transition: 'background 0.2s' }}>
              <div style={{ fontSize: 12, color: th.text }}>{n.msg}</div>
              <div style={{ fontSize: 10, color: th.muted, marginTop: 3 }}>{n.time}</div>
            </div>
          ))}
        </div>
      )}

      {/* Personalize modal */}
      {showPersonalize && <PersonalizeModal th={th} lang={lang} prefs={prefs} setPrefs={setPrefs} onClose={() => setShowPersonalize(false)} />}

      {/* Breaking ticker */}
      <Ticker lang={lang} th={th} />

      {/* ── MAIN ── */}
      <main style={{ maxWidth: 1280, margin: '0 auto', padding: '28px 20px' }}>

        {/* HOME */}
        {(page === 'home' || page === 'players') && (
          <div className="animate-fadeUp">
            {/* Personalized banner */}
            {prefs.clubs?.length > 0 && (
              <div style={{ background: `linear-gradient(90deg,${th.accent}18,transparent)`, border: `1px solid ${th.accent}33`, borderRadius: 12, padding: '10px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 16 }}>⭐</span>
                <span style={{ color: th.text, fontSize: 12, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : 'inherit' }}>
                  {lang === 'en' ? `Personalized for you — ${prefs.clubs.slice(0, 3).join(', ')}${prefs.clubs.length > 3 ? ` +${prefs.clubs.length - 3} more` : ''}` : `مخصص لك — ${prefs.clubs.slice(0, 3).join('، ')}`}
                </span>
              </div>
            )}

            {/* Hero */}
            <div style={{ marginBottom: 28 }}>
              <HeroCard article={sortedArticles[0]} th={th} lang={lang} />
            </div>

            <AdSlot th={th} label="Leaderboard 728×90" h={80} />

            {/* Live strip */}
            <div style={{ background: th.cardBg, border: `1px solid ${th.border}`, borderRadius: 14, padding: '14px 18px', marginBottom: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div className="animate-blink" style={{ width: 8, height: 8, borderRadius: '50%', background: th.accent2 }} />
                <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 2, color: th.text }}>LIVE SCORES</span>
              </div>
              <div className="scroll-x" style={{ display: 'flex', gap: 12, paddingBottom: 4 }}>
                {liveMatches.filter(m => m.status === 'live').map(m => <MatchCard key={m.id} m={m} th={th} lang={lang} />)}
              </div>
            </div>

            {/* Main + Sidebar */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 28 }}>
              <div>
                {/* Category filter */}
                <div className="scroll-x" style={{ display: 'flex', gap: 6, marginBottom: 20, paddingBottom: 4 }}>
                  {(Object.entries(t.categories) as [string, string][]).map(([k, v]) => (
                    <button key={k} onClick={() => setCatFilter(k)} style={{ background: catFilter === k ? th.accent : th.faint, border: `1px solid ${catFilter === k ? th.accent : th.border}`, color: catFilter === k ? '#000' : th.muted, padding: '5px 14px', borderRadius: 20, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'inherit', fontWeight: 700, fontSize: 11, transition: 'all 0.2s', letterSpacing: 0.3 }}>{v}</button>
                  ))}
                </div>

                <SectionLabel title={lang === 'en' ? 'LATEST STORIES' : 'آخر القصص'} accent={th.accent} lang={lang} action={
                  <button style={{ color: th.accent, background: 'none', border: `1px solid ${th.accent}44`, padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 11, fontWeight: 700, fontFamily: 'inherit' }}>{t.viewAll}</button>
                } />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginBottom: 36 }}>
                  {filtered.map((a, i) => (
                    <div key={(a as any).id} style={{ animation: `fadeUp 0.4s ${i * 0.04}s ease both` }}>
                      <NewsCard article={a} th={th} lang={lang} />
                    </div>
                  ))}
                </div>

                <XSection th={th} lang={lang} />

                <SectionLabel title={t.nav.transfers} accent={th.accent3} lang={lang} />
                {transfers.map(tr => <TransferRow key={tr.id} tr={tr} th={th} lang={lang} />)}
              </div>

              {/* Sidebar */}
              <aside style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <AdSlot th={th} label="300×250 Display" h={140} />
                <PollWidget th={th} lang={lang} />
                <FactCarousel th={th} lang={lang} />
                {/* Mini live */}
                <div style={{ background: th.cardBg, border: `1px solid ${th.border}`, borderRadius: 12, padding: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                    <div className="animate-blink" style={{ width: 6, height: 6, borderRadius: '50%', background: th.accent2 }} />
                    <span style={{ color: th.text, fontSize: 11, fontWeight: 800, letterSpacing: 1 }}>LIVE NOW</span>
                  </div>
                  {liveMatches.filter(m => m.status !== 'upcoming').slice(0, 4).map(m => (
                    <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: `1px solid ${th.border}`, fontSize: 11 }}>
                      <span style={{ color: th.muted, fontFamily: 'monospace' }}>{m.hs}</span>
                      <span style={{ color: th.text, fontWeight: 900, fontFamily: 'monospace' }}>{m.hg ?? '-'}{m.hg !== null ? '-' : ''}{m.ag ?? ''}</span>
                      <span style={{ color: th.muted, fontFamily: 'monospace' }}>{m.as}</span>
                      {m.status === 'live' && <span className="animate-blink" style={{ color: th.accent2, fontSize: 8, fontWeight: 800 }}>●</span>}
                    </div>
                  ))}
                </div>
                <Newsletter th={th} lang={lang} />
                <AdSlot th={th} label="300×600 Half Page" h={180} />
              </aside>
            </div>
          </div>
        )}

        {/* LIVE */}
        {(page === 'live' || page === 'matches') && (
          <div className="animate-fadeUp">
            <SectionLabel title={lang === 'en' ? 'LIVE SCORES' : 'النتائج المباشرة'} accent={th.accent2} lang={lang} action={
              <div style={{ display: 'flex', gap: 4 }}>
                {(['live', 'results', 'upcoming'] as const).map(tab => (
                  <button key={tab} onClick={() => setLiveTab(tab)} style={{ background: liveTab === tab ? th.accent2 : th.faint, border: 'none', color: liveTab === tab ? '#fff' : th.muted, padding: '6px 14px', borderRadius: 6, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 700, fontSize: 11, transition: 'all 0.2s' }}>
                    {tab === 'live' ? t.live : tab === 'results' ? (lang === 'en' ? 'Results' : 'النتائج') : (lang === 'en' ? 'Upcoming' : 'القادمة')}
                  </button>
                ))}
              </div>
            } />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(210px,1fr))', gap: 14, marginBottom: 36 }}>
              {shown.map(m => <MatchCard key={m.id} m={m} th={th} lang={lang} />)}
            </div>
            {/* Live match detail */}
            {shown.filter(m => m.status === 'live').length > 0 && (
              <>
                <SectionLabel title={lang === 'en' ? 'MATCH CENTRE' : 'مركز المباريات'} accent={th.accent} lang={lang} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  {shown.filter(m => m.status === 'live').map(m => (
                    <div key={m.id} style={{ background: th.cardBg, border: `1px solid ${th.accent}44`, borderRadius: 16, padding: 22 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                        <span style={{ fontSize: 10, color: th.muted, background: th.faint, padding: '2px 10px', borderRadius: 10 }}>{m.league} • {m.venue}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div className="animate-blink" style={{ width: 7, height: 7, borderRadius: '50%', background: th.accent2 }} />
                          <span style={{ color: th.accent2, fontSize: 11, fontWeight: 800 }}>{m.min}{t.min}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                        <span style={{ fontSize: 15, fontWeight: 900, color: th.text, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Barlow Condensed',sans-serif" }}>{m.home}</span>
                        <div style={{ background: th.faint, borderRadius: 12, padding: '10px 20px', textAlign: 'center' }}>
                          <div style={{ fontSize: 36, fontWeight: 900, fontFamily: 'monospace', color: th.text, letterSpacing: 4 }}>{m.hg}-{m.ag}</div>
                          <div style={{ fontSize: 9, color: th.accent2, fontWeight: 800, letterSpacing: 2 }}>LIVE</div>
                        </div>
                        <span style={{ fontSize: 15, fontWeight: 900, color: th.text, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Barlow Condensed',sans-serif" }}>{m.away}</span>
                      </div>
                      {m.stats && (['poss', 'shots', 'corners'] as const).map(k => (
                        <div key={k} style={{ marginBottom: 8 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: th.muted, marginBottom: 3 }}>
                            <span style={{ fontWeight: 800, color: th.text }}>{m.stats![k][0]}{k === 'poss' ? '%' : ''}</span>
                            <span style={{ letterSpacing: 0.5 }}>{k.toUpperCase()}</span>
                            <span style={{ fontWeight: 800, color: th.text }}>{m.stats![k][1]}{k === 'poss' ? '%' : ''}</span>
                          </div>
                          <div style={{ height: 4, borderRadius: 2, background: th.faint, display: 'flex', overflow: 'hidden' }}>
                            <div style={{ width: `${m.stats![k][0] / (m.stats![k][0] + m.stats![k][1]) * 100}%`, background: th.accent }} />
                            <div style={{ flex: 1, background: th.accent2 }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* TRANSFERS */}
        {page === 'transfers' && (
          <div className="animate-fadeUp">
            <SectionLabel title={lang === 'en' ? 'TRANSFER HUB' : 'سوق الانتقالات'} accent={th.accent3} lang={lang} action={
              <div style={{ display: 'flex', gap: 4 }}>
                {(['all', 'confirmed', 'rumors'] as const).map(tab => (
                  <button key={tab} onClick={() => setTransferTab(tab)} style={{ background: transferTab === tab ? th.accent3 : th.faint, border: 'none', color: transferTab === tab ? '#000' : th.muted, padding: '6px 14px', borderRadius: 6, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 700, fontSize: 11, transition: 'all 0.2s' }}>
                    {tab === 'all' ? (lang === 'en' ? 'All' : 'الكل') : tab === 'confirmed' ? t.confirmed : t.rumor + 's'}
                  </button>
                ))}
              </div>
            } />
            {shownTransfers.map(tr => <TransferRow key={tr.id} tr={tr} th={th} lang={lang} />)}
            <AdSlot th={th} label="Transfer Hub Banner" h={80} />
          </div>
        )}

        {/* LEAGUES */}
        {page === 'leagues' && (
          <div className="animate-fadeUp">
            <SectionLabel title={lang === 'en' ? 'LEAGUE HUB' : 'مركز الدوريات'} accent={th.accent} lang={lang} />
            <div style={{ background: th.cardBg, border: `1px solid ${th.border}`, borderRadius: 14, overflow: 'hidden', marginBottom: 24 }}>
              <div style={{ padding: '14px 20px', borderBottom: `1px solid ${th.border}`, fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 2, color: th.text }}>🏴󠁧󠁢󠁥󠁮󠁧󠁿 {lang === 'en' ? 'Premier League' : 'الدوري الإنجليزي'}</div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ fontSize: 10, color: th.muted, letterSpacing: 0.5 }}>
                    {['#', 'Club', 'P', 'W', 'D', 'L', 'GD', 'Pts'].map(h => <th key={h} style={{ padding: '8px 16px', textAlign: lang === 'ar' ? 'right' : 'left', fontWeight: 600, borderBottom: `1px solid ${th.border}` }}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {leagueTable.map((r, i) => (
                    <tr key={i} style={{ borderBottom: `1px solid ${th.border}`, cursor: 'pointer', transition: 'background 0.2s' }}>
                      <td style={{ padding: '11px 16px', color: r.pos <= 4 ? th.accent : th.muted, fontWeight: 900 }}>{r.pos}</td>
                      <td style={{ padding: '11px 16px', color: th.text, fontWeight: 700, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : 'inherit' }}>{r.club}</td>
                      {[r.p, r.w, r.d, r.l, r.gd].map((v, j) => <td key={j} style={{ padding: '11px 16px', color: th.muted, textAlign: 'center' }}>{v}</td>)}
                      <td style={{ padding: '11px 16px', color: th.accent, fontWeight: 900, textAlign: 'center', fontFamily: 'monospace' }}>{r.pts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <AdSlot th={th} label="Leagues Banner" h={80} />
          </div>
        )}

        {/* TRENDING */}
        {page === 'trending' && (
          <div className="animate-fadeUp">
            <SectionLabel title={t.trending} accent={th.accent2} lang={lang} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24 }}>
              <div>
                {[...sortedArticles].sort((a, b) => (b as any).lensScore - (a as any).lensScore).map((a, i) => (
                  <div key={(a as any).id} style={{ display: 'flex', gap: 14, padding: '14px 0', borderBottom: `1px solid ${th.border}`, cursor: 'pointer', alignItems: 'center' }}>
                    <div style={{ fontSize: 28, fontWeight: 900, color: th.faint, minWidth: 36, textAlign: 'center', fontFamily: "'Bebas Neue',sans-serif" }}>#{i + 1}</div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={(a as any).img} alt="" style={{ width: 72, height: 50, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} />
                    <div style={{ flex: 1, textAlign: lang === 'ar' ? 'right' : 'left' }}>
                      <div style={{ color: getCatColor((a as any).cat, th.accent), fontSize: 9, fontWeight: 800, letterSpacing: 1, marginBottom: 3 }}>{(a as any).cat}</div>
                      <div style={{ color: th.text, fontWeight: 800, fontSize: 13, fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Barlow Condensed',sans-serif", lineHeight: 1.3 }}>{(a as any).title}</div>
                      <div style={{ display: 'flex', gap: 10, marginTop: 4, fontSize: 10, color: th.muted }}>
                        <span>👁 {(a as any).views}</span>
                        <span style={{ color: th.accent, fontWeight: 800 }}>◈ {(a as any).lensScore}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <PollWidget th={th} lang={lang} />
                <FactCarousel th={th} lang={lang} />
                <Newsletter th={th} lang={lang} />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#000', borderTop: `2px solid ${th.navBorder}`, padding: '36px 20px 20px', marginTop: 48 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 28, marginBottom: 28 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{ width: 36, height: 36, background: `linear-gradient(135deg,${th.accent},${th.accent2})`, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚽</div>
                <div>
                  <div style={{ fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : "'Bebas Neue',sans-serif", fontSize: lang === 'ar' ? 18 : 22, letterSpacing: lang === 'ar' ? 0.5 : 2.5, color: '#fff', fontWeight: lang === 'ar' ? 900 : 400 }}>{t.siteName}</div>
                  <div style={{ fontSize: 9, color: th.accent, letterSpacing: 1 }}>{t.tagline}</div>
                </div>
              </div>
              <p style={{ color: th.muted, fontSize: 11, lineHeight: 1.7, maxWidth: 280 }}>{t.footerTagline}</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
                {[{ h: 'ThefootballLens', l: 'EN' }, { h: 'ThefootballLens_AR', l: 'عربي' }].map(({ h, l }) => (
                  <a key={h} href={`https://twitter.com/${h}`} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(29,161,242,0.12)', border: '1px solid rgba(29,161,242,0.2)', color: '#1DA1F2', padding: '5px 12px', borderRadius: 20, fontSize: 10, fontWeight: 700, textDecoration: 'none' }}>𝕏 @{h} ({l})</a>
                ))}
              </div>
              {/* Theme switcher in footer */}
              <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
                {(Object.entries(THEMES) as [ThemeName, typeof THEMES[ThemeName]][]).map(([k, v]) => (
                  <button key={k} onClick={() => setThemeName(k)} style={{ width: 26, height: 26, borderRadius: 6, background: v.bg, border: themeName === k ? `2px solid ${th.accent}` : `1px solid ${th.border}`, cursor: 'pointer', fontSize: 11 }} title={k}>{v.icon}</button>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ color: th.accent, fontFamily: "'Bebas Neue',sans-serif", letterSpacing: 2, fontSize: 14, marginBottom: 12 }}>SECTIONS</h4>
              {(Object.entries(t.nav) as [string, string][]).map(([k, v]) => (
                <div key={k} onClick={() => setPage(k)} style={{ color: th.muted, fontSize: 11, marginBottom: 7, cursor: 'pointer', transition: 'color 0.2s', fontFamily: lang === 'ar' ? "'Cairo',sans-serif" : 'inherit' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = th.accent}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = th.muted}
                >{v}</div>
              ))}
            </div>
            <div>
              <h4 style={{ color: th.accent, fontFamily: "'Bebas Neue',sans-serif", letterSpacing: 2, fontSize: 14, marginBottom: 12 }}>FOLLOW US</h4>
              <div style={{ color: th.muted, fontSize: 11, marginBottom: 6 }}>𝕏 @ThefootballLens</div>
              <div style={{ color: th.muted, fontSize: 11, marginBottom: 6 }}>𝕏 @ThefootballLens_AR</div>
              <div style={{ color: th.muted, fontSize: 11, marginBottom: 6 }}>thefootballlens.com</div>
              <div style={{ marginTop: 16 }}>
                <Newsletter th={th} lang={lang} />
              </div>
            </div>
          </div>
          {/* Pipeline note */}
          <div style={{ background: th.faint, borderRadius: 10, padding: '10px 16px', marginBottom: 16, fontSize: 11, color: th.muted }}>
            🔗 {t.pipelineNote}
          </div>
          <div style={{ borderTop: `1px solid ${th.border}`, paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ color: th.muted, fontSize: 10 }}>© 2026 The Football Lens. All rights reserved.</span>
            <span style={{ color: th.muted, fontSize: 10 }}>Powered by AI · thefootballlens.com</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
