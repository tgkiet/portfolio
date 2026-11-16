import { Radio } from 'lucide-react';
const cx = (...values: Array<string | false | undefined>): string => values.filter(Boolean).join(' ');
export function WeatherArt({ large = false }: { large?: boolean;}) {
  return <div className={cx('work-art weather-art', large && 'large-art')} role="img" aria-label="Concept illustration of a forecast dashboard and Telegram interface">
    <div className="art-overline">WEATHER DATA <span>CONCEPT ILLUSTRATION</span></div>
    <div className="weather-orbits" aria-hidden="true" />
    <div className="forecast-ui">
      <div className="ui-top"><span className="ui-dots"><i /><i /><i /></span>HOURLY OUTLOOK <span>52 LOCATIONS</span></div>
      <div className="ui-label">Weather and air quality</div>
      <svg viewBox="0 0 430 130" role="img" aria-label="Illustrative weather trends, not real observations"><defs><linearGradient id="lineShade" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#55a9a4" stopOpacity=".24" /><stop offset="1" stopColor="#55a9a4" stopOpacity="0" /></linearGradient></defs><path d="M12 24H420M12 60H420M12 98H420" fill="none" stroke="#dae6df" /><path d="M12 103 C51 97 64 109 108 70 S170 27 205 54 S282 99 320 37 S393 50 420 31 L420 126 L12 126Z" fill="url(#lineShade)" /><path className="trend-line" d="M12 103 C51 97 64 109 108 70 S170 27 205 54 S282 99 320 37 S393 50 420 31" stroke="#358f91" strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M12 116 C77 101 93 111 148 96 S239 118 294 91 S361 82 420 73" fill="none" stroke="#e7a878" strokeDasharray="5 7" strokeWidth="2" /><circle cx="320" cy="37" r="5" fill="#358f91" /></svg>
      <div className="ui-footer"><span>HO CHI MINH CITY</span><span>FORECAST · HOURLY</span></div>
    </div>
    <div className="telegram-ui"><div className="telegram-head"><Radio size={12} /> TELEGRAM</div><div className="telegram-bubble">24 hour briefing<br />Weather · PM2.5<br />Temperature · Rain</div><div className="telegram-bottom"><span /><span /><span /></div></div>
  </div>;
}

export function TikiArt({ large = false }: { large?: boolean;}) {
  return <div className={cx('work-art tiki-art', large && 'large-art')} role="img" aria-label="Concept illustration of product collection and Kafka consumer messages">
    <div className="art-overline">COMMERCE DATA <span>CONCEPT ILLUSTRATION</span></div>
    <div className="tiki-grid" aria-hidden="true" />

<div className="catalog-ui">
  <div className="ui-top">
    <span className="ui-dots">
      <i />
      <i />
      <i />
    </span>
    PRODUCT COLLECTION
    <span>CATALOG</span>
  </div>

  <div className="products-ui">
    {['#e9b69b', '#a3c6ba', '#cbb68f', '#b89bc4'].map(
      (color, index) => (
        <div className="product-tile" key={color}>
          <div
            className="product-shape"
            style={
              { '--product': color } as React.CSSProperties
            }
          />
          <i />
          <i />
        </div>
      )
    )}
  </div>

  <div className="ui-footer">
    <span>DISCOVER URLS</span>
    <span>QUEUE EVENTS</span>
  </div>
</div>
    <div className="stream-ui"><div className="stream-heading"><span className="stream-dot" /> KAFKA CONSUMER</div><div>topic: catalog.urls</div><div className="stream-valid">● message persisted</div><div>metadata → MongoDB</div><div>images → MinIO</div><div className="stream-bottom">COMMIT AFTER PROCESSING</div></div>
  </div>;
}
