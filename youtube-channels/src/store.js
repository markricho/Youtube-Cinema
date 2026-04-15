import { create } from 'zustand';

// Days of the week
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Categories
export const CATEGORIES = ['Entertainment', 'Learning', 'Background', 'Podcast'];

const useStore = create((set, get) => ({
  // State
  channels: [
    { id: '1', name: 'Tech Talks', category: 'Learning', defaultDuration: 60 },
    { id: '2', name: 'Comedy Central', category: 'Entertainment', defaultDuration: 30 },
  ],
  videos: [
    { id: 'dQw4w9WgXcQ', title: 'Rick Astley - Never Gonna Give You Up', thumbnailUrl: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg', duration: 213, channelId: '2', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  ],
  timeslots: [],
  currentCategoryFilter: null, // null means all

  // Actions
  addChannel: (channel) => set((state) => ({
    channels: [...state.channels, { ...channel, id: Date.now().toString() }]
  })),

  addVideo: (video) => set((state) => ({
    videos: state.videos.find(v => v.id === video.id) ? state.videos : [...state.videos, { ...video, id: video.id }]
  })),

  scheduleVideo: (videoId, day, startHour) => {
    const video = get().videos.find(v => v.id === videoId);
    if (!video) return false;

    const duration = video.duration || get().channels.find(c => c.id === video.channelId)?.defaultDuration || 60;
    const endHour = startHour + Math.ceil(duration / 60);

    // Check for conflicts
    const conflicts = get().timeslots.filter(ts =>
      ts.day === day && !(ts.endHour <= startHour || ts.startHour >= endHour)
    );
    if (conflicts.length > 0) return false; // Conflict

    set((state) => ({
      timeslots: [...state.timeslots, {
        id: Date.now().toString(),
        videoId,
        day,
        startHour,
        endHour
      }]
    }));
    return true;
  },

  rescheduleVideo: (videoId, newDay, newStartHour) => {
    const video = get().videos.find(v => v.id === videoId);
    if (!video) return false;

    const duration = video.duration || get().channels.find(c => c.id === video.channelId)?.defaultDuration || 60;
    const newEndHour = newStartHour + Math.ceil(duration / 60);

    // Check for conflicts (excluding current video's slots)
    const conflicts = get().timeslots.filter(ts =>
      ts.videoId !== videoId && ts.day === newDay && !(ts.endHour <= newStartHour || ts.startHour >= newEndHour)
    );
    if (conflicts.length > 0) return false; // Conflict

    set((state) => ({
      timeslots: state.timeslots.map(ts =>
        ts.videoId === videoId
          ? { ...ts, day: newDay, startHour: newStartHour, endHour: newEndHour }
          : ts
      )
    }));
    return true;
  },

  setCategoryFilter: (category) => set({ currentCategoryFilter: category }),

  // Getters
  getFilteredChannels: () => {
    const { channels, currentCategoryFilter } = get();
    return currentCategoryFilter ? channels.filter(c => c.category === currentCategoryFilter) : channels;
  },

  getScheduledVideos: () => {
    const { videos, timeslots, channels } = get();
    return timeslots.map(ts => {
      const video = videos.find(v => v.id === ts.videoId);
      const channel = channels.find(c => c.id === video?.channelId);
      return {
        ...ts,
        video,
        channel
      };
    });
  }
}));

export default useStore;