// Mock YouTube API service
// In production, replace with real API calls using axios and YouTube Data API v3

const MOCK_VIDEOS = [
  {
    id: 'dQw4w9WgXcQ',
    title: 'Rick Astley - Never Gonna Give You Up',
    thumbnailUrl: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
    duration: 213,
    channelTitle: 'Rick Astley'
  },
  {
    id: '9bZkp7q19f0',
    title: 'PSY - GANGNAM STYLE',
    thumbnailUrl: 'https://img.youtube.com/vi/9bZkp7q19f0/mqdefault.jpg',
    duration: 252,
    channelTitle: 'officialpsy'
  },
  {
    id: 'kJQP7kiw5Fk',
    title: 'Despacito',
    thumbnailUrl: 'https://img.youtube.com/vi/kJQP7kiw5Fk/mqdefault.jpg',
    duration: 280,
    channelTitle: 'Luis Fonsi'
  },
  {
    id: 'hTWKbfoikeg',
    title: 'Nirvana - Smells Like Teen Spirit',
    thumbnailUrl: 'https://img.youtube.com/vi/hTWKbfoikeg/mqdefault.jpg',
    duration: 301,
    channelTitle: 'Nirvana'
  },
  {
    id: 'JGwWNGJdvx8',
    title: 'Ed Sheeran - Shape of You',
    thumbnailUrl: 'https://img.youtube.com/vi/JGwWNGJdvx8/mqdefault.jpg',
    duration: 263,
    channelTitle: 'Ed Sheeran'
  }
];

export const searchVideos = async (query) => {
  // Mock search - case insensitive partial match
  const lowerQuery = query.toLowerCase();
  const matches = MOCK_VIDEOS.filter(video =>
    video.title.toLowerCase().includes(lowerQuery) ||
    video.channelTitle.toLowerCase().includes(lowerQuery)
  );

  // If no matches, return all videos (for demo purposes)
  return matches.length > 0 ? matches.slice(0, 10) : MOCK_VIDEOS.slice(0, 10);
};

export const getVideoDetails = async (videoId) => {
  // Mock details
  const video = MOCK_VIDEOS.find(v => v.id === videoId);
  if (!video) throw new Error('Video not found');
  return {
    ...video,
    youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`
  };
};

// Real implementation would be:
// import axios from 'axios';
// const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;
// const BASE_URL = 'https://www.googleapis.com/youtube/v3';
//
// export const searchVideos = async (query) => {
//   const response = await axios.get(`${BASE_URL}/search`, {
//     params: { q: query, type: 'video', part: 'snippet', maxResults: 10, key: API_KEY }
//   });
//   return response.data.items.map(item => ({
//     id: item.id.videoId,
//     title: item.snippet.title,
//     thumbnailUrl: item.snippet.thumbnails.medium.url,
//     channelTitle: item.snippet.channelTitle
//   }));
// };
//
// export const getVideoDetails = async (videoId) => {
//   const response = await axios.get(`${BASE_URL}/videos`, {
//     params: { id: videoId, part: 'snippet,contentDetails', key: API_KEY }
//   });
//   const item = response.data.items[0];
//   const duration = parseDuration(item.contentDetails.duration); // Parse ISO 8601
//   return {
//     id: videoId,
//     title: item.snippet.title,
//     thumbnailUrl: item.snippet.thumbnails.medium.url,
//     duration,
//     youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`
//   };
// };
//
// const parseDuration = (duration) => {
//   const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
//   const hours = parseInt(match[1]) || 0;
//   const minutes = parseInt(match[2]) || 0;
//   const seconds = parseInt(match[3]) || 0;
//   return hours * 3600 + minutes * 60 + seconds;
// };