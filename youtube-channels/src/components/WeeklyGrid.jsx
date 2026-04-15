import { useDrop } from 'react-dnd';
import useStore, { DAYS } from '../store';
import HourSlot from './HourSlot';

const WeeklyGrid = () => {
  const { getScheduledVideos } = useStore();

  const scheduled = getScheduledVideos();

  return (
    <div className="weekly-grid">
      {/* Header row with days */}
      <div className="grid-header">
        <div className="time-column"></div>
        {DAYS.map(day => (
          <div key={day} className="day-header">{day.slice(0, 3)}</div>
        ))}
      </div>

      {/* Grid rows */}
      {Array.from({ length: 24 }, (_, hour) => (
        <div key={hour} className="grid-row">
          <div className="time-label">{hour}:00</div>
          {DAYS.map(day => {
            const slotVideo = scheduled.find(s =>
              s.day === day && s.startHour <= hour && s.endHour > hour
            );
            return (
              <HourSlot
                key={`${day}-${hour}`}
                day={day}
                hour={hour}
                video={slotVideo?.video}
                channel={slotVideo?.channel}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default WeeklyGrid;