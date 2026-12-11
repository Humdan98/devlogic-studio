import { LOADER_LOGO } from "@/lib/loader-logo";

const S = { fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1 } as const;

// Tech icons drawn one after another, then the logo slides in.
const ICONS = [
  <path key="code" {...S} d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />,
  <>
    <rect {...S} x="3" y="4.5" width="18" height="15" rx="2" />
    <path {...S} d="M3 9h18M6.5 6.8h.01M9 6.8h.01" />
  </>,
  <>
    <circle {...S} cx="12" cy="12" r="3.2" />
    <path {...S} d="M12 2.8v2.6M12 18.6v2.6M21.2 12h-2.6M5.4 12H2.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8M18.5 18.5l-1.8-1.8M7.3 7.3L5.5 5.5" />
    <circle {...S} cx="12" cy="12" r="6.4" />
  </>,
  <>
    <path {...S} d="M4 20c2.5-6 6-9.5 16-16" />
    <rect {...S} x="2.5" y="18.5" width="3" height="3" rx=".5" />
    <rect {...S} x="18.5" y="2.5" width="3" height="3" rx=".5" />
    <path {...S} d="M4 7.5h7M17 16.5v-7" />
  </>,
  <>
    <path {...S} d="M5 8h14l-1.2 12.2a1 1 0 01-1 .8H7.2a1 1 0 01-1-.8L5 8z" />
    <path {...S} d="M9 10.5V6.5a3 3 0 016 0v4" />
  </>,
  <path key="bolt" {...S} d="M13 2.5L5 13.5h6l-1 8 8-11h-6l1-8z" />,
];

// Runs before the page paints: returning visitors get the quick version.
const QUICK = `try{if(sessionStorage.getItem('dls-intro'))document.getElementById('loader').classList.add('loader--quick')}catch(e){}`;
const NOSCRIPT = `.loader{display:none!important}html.is-loading,html.is-loading body{overflow:auto!important}[data-aos]{opacity:1!important;transform:none!important}`;

export default function Loader() {
  return (
    <>
      <a className="skip-link" href="#top">Skip to content</a>
      <div className="loader" id="loader" data-loader="" role="status" aria-label="Loading page" suppressHydrationWarning>
        <div className="loader__stage" aria-hidden="true">
          <div className="loader__icons">
            {ICONS.map((icon, i) => (
              <svg key={i} className="loader__icon" style={{ "--i": i } as React.CSSProperties} viewBox="0 0 24 24">
                {icon}
              </svg>
            ))}
          </div>
          <div className="loader__brand">
            <img className="loader__mark" src={LOADER_LOGO} alt="" width="52" height="52" />
            <div className="loader__word">
              <strong>Dev Logic <em>Studio</em></strong>
              <span>Digital solutions providers</span>
            </div>
          </div>
        </div>
        <div className="loader__bar" aria-hidden="true"><span id="loaderBar" /></div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: QUICK }} />
      <noscript><style dangerouslySetInnerHTML={{ __html: NOSCRIPT }} /></noscript>
    </>
  );
}
