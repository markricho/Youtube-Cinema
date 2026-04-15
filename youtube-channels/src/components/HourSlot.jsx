import { useDrop } from 'react-dnd';
import { useState } from 'react';
import useStore from '../store';
import VideoCard from './VideoCard';

const HourSlot = ({ day, hour, video, channel }) => {
  const { scheduleVideo, rescheduleVideo, timeslots } = useStore();
  const [showTooltip, setShowTooltip] = useState(false);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'video',
    drop: (item) => {
      const existingSlot = timeslots.find(ts => ts.videoId === item.id);
      if (existingSlot) {
        rescheduleVideo(item.id, day, hour);
      } else {
        scheduleVideo(item.id, day, hour);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      className={`hour-slot ${isOver ? 'hover' : ''} ${video ? 'occupied' : 'empty'}`}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {video ? (
        <VideoCard video={video} channel={channel} />
      ) : (
        <div className="empty-slot">
          +
          {showTooltip && (
            <div className="tooltip">
              Drag a video here to schedule
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default HourSlot;