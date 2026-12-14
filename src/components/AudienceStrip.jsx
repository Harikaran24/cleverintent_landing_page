import { AudienceIcon } from './Icons';

export default function AudienceStrip({ rows }) {
  return (
    <section className="strip">
      <div className="wrap strip-grid">
        {rows.map((row) => (
          <div className="srow" key={row.heading}>
            <p className="srow-label">{row.heading}</p>
            <ul>
              {row.items.map((item) => (
                <li key={item.label}>
                  <span className="si" aria-hidden="true">
                    <AudienceIcon name={item.icon} />
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
