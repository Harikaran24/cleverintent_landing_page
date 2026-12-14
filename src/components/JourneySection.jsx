import { useState } from 'react';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

export default function JourneySection({ data }) {
  const [activeStop, setActiveStop] = useState(null);

  return (
    <section className="band dark" id="journey">
      <div className="wrap">
        <Reveal className="band-head">
          <h2>{data.heading}</h2>
          <p className="lead">{data.lead}</p>
        </Reveal>

        <StaggerGroup className="route">
          {data.stops.map((stop, idx) => (
            <StaggerItem key={stop.title}>
              <div
                className={`stop${activeStop === idx ? ' active' : ''}`}
                style={{ height: '100%' }}
                onMouseEnter={() => setActiveStop(idx)}
                onMouseLeave={() => setActiveStop(null)}
              >
                <span className="stop-node" aria-hidden="true">
                  0{idx + 1}
                </span>
                <h3>{stop.title}</h3>
                <p>{stop.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
