import type { Copy } from '../../content';

export function WeatherArt({ copy, large = false }: { copy: Copy; large?: boolean }) {
  const a = copy.artwork;
  return <div className={`work-art weather-art${large ? ' large-art' : ''}`} role="img" aria-label={a.weatherLabel}>
    <div className="art-overline"><span>{a.weatherCategory}</span><span>{a.illustration}</span></div>
    <div className="weather-workspace" aria-hidden="true">
      <div className="forecast-ui">
        <div className="ui-top"><span>{a.location}</span><span>{a.model}</span></div>
        <div className="ui-label">{a.weather}</div>
        <div className="chart-legend"><span>{a.temperature}</span><span>{a.air}</span><small>{a.sample}</small></div>
        <svg viewBox="0 0 460 100" preserveAspectRatio="none"><path d="M8 15H452M8 45H452M8 75H452" className="chart-grid" /><path d="M8 68L63 59L119 35L174 27L230 41L285 54L341 39L396 19L452 28" className="weather-line" /><path d="M8 80L63 76L119 62L174 67L230 60L285 65L341 55L396 59L452 47" className="air-line" /></svg>
        <div className="chart-times"><span>06:00</span><span>12:00</span><span>18:00</span></div>
      </div>
      <div className="telegram-ui"><span>TELEGRAM</span><strong>{a.briefing}</strong><p>{a.briefingBody}</p></div>
    </div>
    <div className="art-foot" aria-hidden="true"><span>Open-Meteo → PostgreSQL → dbt</span><span>Superset + Telegram</span></div>
  </div>;
}

export function TikiArt({ copy, large = false }: { copy: Copy; large?: boolean }) {
  const a = copy.artwork;
  return <div className={`work-art tiki-art${large ? ' large-art' : ''}`} role="img" aria-label={a.tikiLabel}>
    <div className="art-overline"><span>{a.tikiCategory}</span><span>{a.illustration}</span></div>
    <div className="catalog-workspace" aria-hidden="true">
      <div className="catalog-ui"><div className="ui-top"><span>{a.queue}</span><span>catalog.urls</span></div>
        <div className="catalog-row"><span className="catalog-index">01</span><code>/product/sample-a</code><span>{a.discovered}</span></div>
        <div className="catalog-row"><span className="catalog-index">02</span><code>/product/sample-b</code><span>{a.processing}</span></div>
        <div className="catalog-row"><span className="catalog-index">03</span><code>/product/sample-c</code><span>{a.persisted}</span></div>
        <div className="catalog-note">{a.source}</div>
      </div>
      <div className="stream-ui"><span className="stream-heading">{a.consumer}</span><div><span>01</span>{a.metadata}<small>MongoDB</small></div><div><span>02</span>{a.images}<small>MinIO</small></div><strong>{a.commit}</strong></div>
    </div>
    <div className="art-foot" aria-hidden="true"><span>Selenium → Kafka → MongoDB + MinIO</span><span>{a.retry}</span></div>
  </div>;
}
