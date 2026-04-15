import { useDrag } from 'react-dnd';

const VideoCard = ({ video, channel }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'video',
    item: { id: video.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`video-card ${isDragging ? 'dragging' : ''}`}
    >
      <img src={video.thumbnailUrl} alt={video.title} />
      <div className="video-info">
        <h4>{video.title}</h4>
        <p>{channel?.name || 'Unknown Channel'}</p>
      </div>
    </div>
  );
};

export default VideoCard;