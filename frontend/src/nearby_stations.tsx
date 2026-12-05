import { useTranslation } from 'react-i18next'

/** Presentation-only schematic: these markers are fictional and have no geographic meaning. */
export function NearbyStations() {
  const { t } = useTranslation()

  return <section className="nearby-stations stack" aria-label={t('stationsTitle')}>
    <div>
      <h3>{t('stationsTitle')}</h3>
      <p className="muted">{t('stationsIllustrative')}</p>
    </div>
    <figure className="station-figure">
      <svg viewBox="0 0 1200 650" role="img" aria-label={t('stationsFigureAlt')}>
        <defs><pattern id="urban-blocks" width="120" height="100" patternUnits="userSpaceOnUse"><rect x="12" y="12" width="40" height="28" rx="3" fill="#ece6dc"/><rect x="63" y="12" width="45" height="28" rx="3" fill="#f1ece4"/><rect x="12" y="50" width="55" height="38" rx="3" fill="#f1ece4"/><rect x="78" y="50" width="30" height="38" rx="3" fill="#ece6dc"/></pattern></defs>
        <rect width="1200" height="650" fill="#f9f6f2" />
        <rect width="1200" height="84" fill="#fff" />
        <path d="M0 83H1200" stroke="#e6ddd1"/>
        <text x="40" y="37" fontFamily="system-ui,sans-serif" fontSize="17" fontWeight="750" letterSpacing="1.3" fill="#654b21">BOMBA RESPONSE COVERAGE</text>
        <text x="40" y="61" fontFamily="system-ui,sans-serif" fontSize="13" fill="#6f6251">ILLUSTRATIVE SCHEMATIC · FICTIONAL LOCATIONS</text>
        <rect x="1010" y="24" width="150" height="36" rx="18" fill="#f4ead8"/><text x="1085" y="47" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="12" fontWeight="700" letterSpacing="1" fill="#654b21">DEMO ONLY</text>
        <rect y="84" width="1200" height="566" fill="#f9f6f2"/><rect y="84" width="1200" height="566" fill="url(#urban-blocks)" opacity=".72"/>
        <path d="M-30 500 220 410 420 430 650 295 860 320 1230 150M-20 190 220 250 390 150 600 190 840 115 1220 145M170 80 190 230 160 390 270 670M530 75 500 230 560 390 500 670M900 70 840 210 930 390 870 670" fill="none" stroke="#dfd8ce" strokeWidth="30" strokeLinejoin="round"/>
        <path d="M-30 500 220 410 420 430 650 295 860 320 1230 150M-20 190 220 250 390 150 600 190 840 115 1220 145M170 80 190 230 160 390 270 670M530 75 500 230 560 390 500 670M900 70 840 210 930 390 870 670" fill="none" stroke="#fff" strokeWidth="26" strokeLinejoin="round"/>
        <g fontFamily="system-ui,sans-serif" fontSize="12" fontWeight="650" letterSpacing="1.4" fill="#8d806f"><text x="260" y="340">NORTH SECTOR</text><text x="720" y="460">CENTRAL SECTOR</text><text x="900" y="225">EAST SECTOR</text></g>
        {[{x:220,y:250,n:'01'},{x:390,y:150,n:'02'},{x:840,y:115,n:'03'},{x:160,y:390,n:'04'},{x:930,y:390,n:'05'}].map(p=><g key={p.n} transform={`translate(${p.x} ${p.y})`}>
          <circle r="23" fill="#fff" stroke="#d5a353" strokeWidth="3"/><circle r="17" fill="#654b21"/><text x="0" y="5" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="12" fontWeight="700" fill="#fff">{p.n}</text>
        </g>)}
        <g transform="translate(610 335)"><circle r="30" fill="#fff" stroke="#d5a353" strokeWidth="2"/><circle r="22" fill="#212121"/><circle r="6" fill="#fff"/><circle r="39" fill="none" stroke="#654b21" strokeWidth="2" strokeDasharray="5 6" opacity=".55"/></g>
        <g transform="translate(40 570)"><rect width="490" height="52" rx="6" fill="#fff" stroke="#e6ddd1"/><circle cx="25" cy="26" r="11" fill="#654b21"/><text x="46" y="30" fontFamily="system-ui,sans-serif" fontSize="13" fill="#212121">Fictional station</text><circle cx="240" cy="26" r="11" fill="#212121"/><text x="260" y="30" fontFamily="system-ui,sans-serif" fontSize="13" fill="#212121">Fictional incident</text></g>
        <text x="1160" y="612" textAnchor="end" fontFamily="system-ui,sans-serif" fontSize="11" fontWeight="650" letterSpacing="1.2" fill="#6f6251">NOT TO SCALE · NO REAL STATION DATA</text>
      </svg>
      <figcaption>{t('stationsFigureCaption')}</figcaption>
    </figure>
  </section>
}
