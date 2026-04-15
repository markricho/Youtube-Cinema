import { useState } from 'react';
import { Search, Filter, Library } from 'lucide-react';
import { useDrag } from 'react-dnd';
import useStore, { CATEGORIES } from '../store';
import { searchVideos, getVideoDetails } from '../services/youtubeApi';

const SearchResult = ({ video }) => {
  const { addVideo } = useStore();

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'video',
    item: { id: video.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const handleClick = async () => {
    try {
      const details = await getVideoDetails(video.id);
      addVideo({
        ...details,
        channelId: '1', // Default to first channel
      });
    } catch (error) {
      console.error('Failed to add video:', error);
    }
  };

  return (
    <div
      ref={drag}
      className={`search-result ${isDragging ? 'dragging' : ''}`}
      onClick={handleClick}
      style={{ cursor: 'grab' }}
    >
      <img src={video.thumbnailUrl} alt={video.title} />
      <div>
        <h4>{video.title}</h4>
        <p>{video.channelTitle}</p>
      </div>
    </div>
  );
};

const VideoLibrary = () => {
  const { videos, channels } = useStore();

  return (
    <div className="video-library">
      <h3><Library size={20} /> Video Library</h3>
      <div className="library-videos">
        {videos.map(video => {
          const channel = channels.find(c => c.id === video.channelId);
          return (
            <VideoLibraryItem key={video.id} video={video} channel={channel} />
          );
        })}
      </div>
    </div>
  );
};

const VideoLibraryItem = ({ video, channel }) => {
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
      className={`library-item ${isDragging ? 'dragging' : ''}`}
      style={{ cursor: 'grab' }}
    >
      <img src={video.thumbnailUrl} alt={video.title} />
      <div>
        <h4>{video.title}</h4>
        <p>{channel?.name || 'Unknown Channel'}</p>
      </div>
    </div>
  );
};

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showLibrary, setShowLibrary] = useState(false);
  const { setCategoryFilter, currentCategoryFilter } = useStore();

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    try {
      const results = await searchVideos(searchQuery);
      setSearchResults(results);
    } catch (error) {
      console.error('Search failed:', error);
    }
  };

  return (
    <header className="header">
      <div className="search-section">
        <div className="search-input">
          <input
            type="text"
            placeholder="Search YouTube videos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>
            <Search size={20} />
          </button>
          <button onClick={() => setShowLibrary(!showLibrary)}>
            <Library size={20} />
          </button>
        </div>
        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map(video => (
              <SearchResult key={video.id} video={video} />
            ))}
          </div>
        )}
        {showLibrary && <VideoLibrary />}
      </div>

      <div className="filter-section">
        <Filter size={20} />
        <select
          value={currentCategoryFilter || ''}
          onChange={(e) => setCategoryFilter(e.target.value || null)}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
    </header>
  );
};

export default Header;