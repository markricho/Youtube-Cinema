import YouTube from 'react-youtube';

const VideoPlayer = () => {
  // TODO: Get current playing video based on time
  const currentVideoId = null; // Mock

  const opts = {
    height: '390',
    width: '640',
    playerVars: {
      autoplay: 0,
    },
  };

  return (
    <div className="video-player">
      {currentVideoId ? (
        <YouTube videoId={currentVideoId} opts={opts} />
      ) : (
        <div className="no-video">No video playing</div>
      )}
    </div>
  );
};

export default VideoPlayer;