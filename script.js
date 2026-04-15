// YouTube Viewing Schedule JavaScript

// Schedule data stored in localStorage
let schedule = {};
let currentWeekOffset = 0; // 0 = current week, -1 = previous week, 1 = next week

// Current video being edited
let currentEditVideo = null;

// Days and times
const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const times = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

// Load schedule for current week
function loadCurrentWeekSchedule() {
    const weekKey = getWeekKey(currentWeekOffset);
    schedule = JSON.parse(localStorage.getItem(`youtubeSchedule_${weekKey}`)) || {};

    // Initialize schedule if empty
    days.forEach(day => {
        if (!schedule[day]) {
            schedule[day] = {};
        }
        times.forEach(time => {
            if (!schedule[day][time]) {
                schedule[day][time] = []; // Now an array to hold multiple videos
            }
        });
    });
}

// Save schedule for current week
function saveCurrentWeekSchedule() {
    const weekKey = getWeekKey(currentWeekOffset);
    localStorage.setItem(`youtubeSchedule_${weekKey}`, JSON.stringify(schedule));
}

// Get week key based on offset from current week
function getWeekKey(offset) {
    const now = new Date();
    const currentWeekStart = new Date(now);
    currentWeekStart.setDate(now.getDate() - now.getDay()); // Start of current week (Sunday)

    const targetWeekStart = new Date(currentWeekStart);
    targetWeekStart.setDate(currentWeekStart.getDate() + (offset * 7));

    return targetWeekStart.toISOString().split('T')[0]; // YYYY-MM-DD format
}

// Update week display
function updateWeekDisplay() {
    const weekDisplay = document.getElementById('currentWeekDisplay');
    if (currentWeekOffset === 0) {
        weekDisplay.textContent = 'This Week';
    } else if (currentWeekOffset === 1) {
        weekDisplay.textContent = 'Next Week';
    } else if (currentWeekOffset === -1) {
        weekDisplay.textContent = 'Last Week';
    } else {
        const weekDate = new Date();
        weekDate.setDate(weekDate.getDate() + (currentWeekOffset * 7));
        weekDisplay.textContent = `Week of ${weekDate.toLocaleDateString()}`;
    }

    // Update button states
    document.getElementById('prevWeek').disabled = false; // Allow going back indefinitely
    document.getElementById('nextWeek').disabled = currentWeekOffset >= 4; // Limit forward to 4 weeks
}

// Function to extract YouTube video ID from URL
function extractVideoId(url) {
    const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
}

// Function to fetch video details using YouTube oEmbed API
async function fetchVideoDetails(videoId) {
    try {
        const response = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`);
        if (!response.ok) {
            throw new Error('Failed to fetch video details');
        }
        const data = await response.json();
        return {
            title: data.title,
            thumbnail: data.thumbnail_url,
            videoId: videoId
        };
    } catch (error) {
        console.error('Error fetching video details:', error);
        return null;
    }
}

// Function to render the schedule
function renderSchedule() {
    const scheduleGrid = document.getElementById('scheduleGrid');
    scheduleGrid.innerHTML = '';

    // Header row
    const headerRow = document.createElement('div');
    headerRow.className = 'schedule-header';
    headerRow.textContent = 'Time';
    scheduleGrid.appendChild(headerRow);

    days.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'schedule-header';
        dayHeader.textContent = day.charAt(0).toUpperCase() + day.slice(1);
        scheduleGrid.appendChild(dayHeader);
    });

    // Time rows
    times.forEach(time => {
        const timeSlot = document.createElement('div');
        timeSlot.className = 'time-slot';
        timeSlot.textContent = formatTime(time);
        scheduleGrid.appendChild(timeSlot);

        days.forEach(day => {
            const cell = document.createElement('div');
            cell.className = 'schedule-cell';
            cell.dataset.day = day;
            cell.dataset.time = time;
            const videos = schedule[day][time];

            if (videos && videos.length > 0) {
                videos.forEach((video, index) => {
                    const videoItem = document.createElement('div');
                    videoItem.className = 'video-item compact';
                    videoItem.draggable = true;
                    videoItem.dataset.day = day;
                    videoItem.dataset.time = time;
                    videoItem.dataset.index = index;

                    // Compact layout: title on left, thumbnail on right
                    const titleDiv = document.createElement('div');
                    titleDiv.className = 'video-title';
                    titleDiv.textContent = video.title;

                    const thumbnailDiv = document.createElement('div');
                    thumbnailDiv.className = 'video-thumbnail';
                    thumbnailDiv.innerHTML = `<img src="${video.thumbnail}" alt="${video.title}">`;

                    const categoryBadge = document.createElement('div');
                    categoryBadge.className = 'video-category';
                    categoryBadge.textContent = video.category;

                    const actionsDiv = document.createElement('div');
                    actionsDiv.className = 'video-actions';

                    const editBtn = document.createElement('button');
                    editBtn.textContent = 'Edit';
                    editBtn.onclick = (e) => {
                        e.stopPropagation();
                        editVideo(day, time, video, index);
                    };

                    const duplicateBtn = document.createElement('button');
                    duplicateBtn.textContent = 'Duplicate';
                    duplicateBtn.onclick = (e) => {
                        e.stopPropagation();
                        duplicateVideo(day, time, video, index);
                    };

                    const removeBtn = document.createElement('button');
                    removeBtn.textContent = '×';
                    removeBtn.onclick = (e) => {
                        e.stopPropagation();
                        removeVideo(day, time, index);
                    };

                    actionsDiv.appendChild(editBtn);
                    actionsDiv.appendChild(duplicateBtn);
                    actionsDiv.appendChild(removeBtn);

                    videoItem.appendChild(titleDiv);
                    videoItem.appendChild(thumbnailDiv);
                    videoItem.appendChild(categoryBadge);
                    videoItem.appendChild(actionsDiv);

                    videoItem.addEventListener('click', () => openVideoModal(video.videoId));

                    // Add drag event listeners
                    videoItem.addEventListener('dragstart', (e) => handleDragStart(e, index));
                    videoItem.addEventListener('dragend', handleDragEnd);

                    cell.appendChild(videoItem);
                });
            }

            // Add drop event listeners to cells
            cell.addEventListener('dragover', handleDragOver);
            cell.addEventListener('drop', handleDrop);

            scheduleGrid.appendChild(cell);
        });
    });

    // Save to localStorage
    saveCurrentWeekSchedule();
}

// Function to format time for display
function formatTime(time) {
    const [hour, minute] = time.split(':');
    const hour12 = hour % 12 || 12;
    const ampm = hour < 12 ? 'AM' : 'PM';
    return `${hour12}:${minute} ${ampm}`;
}

// Function to duplicate a video
function duplicateVideo(day, time, video, index) {
    // Duplicate to the same slot
    if (!schedule[day][time]) {
        schedule[day][time] = [];
    }
    schedule[day][time].push({ ...video }); // Create a copy and add to the same slot

    renderSchedule();
    showNotification('Video duplicated successfully!', 'success');
}

// Function to remove a video
function removeVideo(day, time, index) {
    if (confirm('Are you sure you want to remove this video from your schedule?')) {
        if (schedule[day][time] && schedule[day][time][index]) {
            schedule[day][time].splice(index, 1);
            // If array is empty, set to empty array
            if (schedule[day][time].length === 0) {
                schedule[day][time] = [];
            }
            renderSchedule();
            showNotification('Video removed from schedule', 'info');
            // Check for cool notifications after removal
            setTimeout(() => checkForCoolNotifications(), 1000);
        }
    }
}

// Function to navigate to previous week
function goToPrevWeek() {
    currentWeekOffset--;
    loadCurrentWeekSchedule();
    updateWeekDisplay();
    renderSchedule();
    showNotification(`Time traveling to ${currentWeekOffset === -1 ? 'last week' : `${Math.abs(currentWeekOffset)} weeks ago`}!`, 'fun');
}

// Function to navigate to next week
function goToNextWeek() {
    if (currentWeekOffset < 4) {
        currentWeekOffset++;
        loadCurrentWeekSchedule();
        updateWeekDisplay();
        renderSchedule();
        showNotification(`Fast forwarding to ${currentWeekOffset === 1 ? 'next week' : `${currentWeekOffset} weeks ahead`}!`, 'fun');
    }
}

// Function to edit a video (opens modal)
function editVideo(day, time, video, index) {
    // Store current video info for editing
    currentEditVideo = { day, time, video, index };

    // Populate edit modal
    document.getElementById('editTitle').value = video.title;
    document.getElementById('editCategory').value = video.category;
    document.getElementById('editDay').value = day;
    document.getElementById('editTime').value = time;

    // Show edit modal
    document.getElementById('editModal').style.display = 'block';
}

// Function to handle edit form submission
function handleEditSubmit(e) {
    e.preventDefault();

    const newDay = document.getElementById('editDay').value;
    const newTime = document.getElementById('editTime').value;
    const newCategory = document.getElementById('editCategory').value;

    const { day: oldDay, time: oldTime, video, index } = currentEditVideo;

    // Remove from old slot
    if (schedule[oldDay][oldTime] && schedule[oldDay][oldTime][index]) {
        schedule[oldDay][oldTime].splice(index, 1);
        // If array is empty, set to empty array
        if (schedule[oldDay][oldTime].length === 0) {
            schedule[oldDay][oldTime] = [];
        }
    }

    // Add to new slot
    if (!schedule[newDay][newTime]) {
        schedule[newDay][newTime] = [];
    }

    // Check if there's already a video at this time slot
    if (schedule[newDay][newTime].length > 0) {
        if (!confirm('There are already videos scheduled for this time. Add this video to the slot?')) {
            // Restore to old position
            if (!schedule[oldDay][oldTime]) {
                schedule[oldDay][oldTime] = [];
            }
            schedule[oldDay][oldTime].splice(index, 0, video);
            closeEditModal();
            return;
        }
    }

    video.category = newCategory;
    schedule[newDay][newTime].push(video);
    renderSchedule();
    closeEditModal();
    showNotification('Video updated successfully!', 'success');
}

// Function to close edit modal
function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
    currentEditVideo = null;
}

// Drag and Drop functionality
let draggedVideo = null;
let draggedFrom = null;

function handleDragStart(e, index = 0) {
    draggedVideo = e.target.closest('.video-item');
    draggedFrom = {
        day: draggedVideo.dataset.day,
        time: draggedVideo.dataset.time,
        index: parseInt(draggedVideo.dataset.index) || index
    };
    draggedVideo.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd(e) {
    draggedVideo.classList.remove('dragging');
    draggedVideo = null;
    draggedFrom = null;

    // Remove drag-over classes
    document.querySelectorAll('.schedule-cell.drag-over').forEach(cell => {
        cell.classList.remove('drag-over');
    });
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    const cell = e.target.closest('.schedule-cell');
    if (cell) {
        // Remove previous drag-over
        document.querySelectorAll('.schedule-cell.drag-over').forEach(c => {
            c.classList.remove('drag-over');
        });
        cell.classList.add('drag-over');
    }
}

function handleDrop(e) {
    e.preventDefault();

    const cell = e.target.closest('.schedule-cell');
    if (!cell) return;

    const targetDay = cell.dataset.day;
    const targetTime = cell.dataset.time;

    if (targetDay && targetTime) {
        // Get the video from the array
        const video = schedule[draggedFrom.day][draggedFrom.time][draggedFrom.index];

        // Remove from old slot
        schedule[draggedFrom.day][draggedFrom.time].splice(draggedFrom.index, 1);
        // If array is empty, set to empty array
        if (schedule[draggedFrom.day][draggedFrom.time].length === 0) {
            schedule[draggedFrom.day][draggedFrom.time] = [];
        }

        // Add to new slot
        if (!schedule[targetDay][targetTime]) {
            schedule[targetDay][targetTime] = [];
        }

        schedule[targetDay][targetTime].push(video);
        renderSchedule();
        showNotification('Video rescheduled successfully!', 'success');
    }
}

// Function to open video modal
function openVideoModal(videoId) {
    const modal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    videoPlayer.innerHTML = `<iframe width="100%" height="100%" src="https://www.youtube.com/embed/${videoId}" frameborder="0" allowfullscreen></iframe>`;
    modal.style.display = 'block';
}

// Event listeners
document.getElementById('addVideoForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const url = document.getElementById('videoUrl').value;
    const category = document.getElementById('categorySelect').value;
    const day = document.getElementById('daySelect').value;
    const time = document.getElementById('timeSelect').value;

    const videoId = extractVideoId(url);
    if (!videoId) {
        alert('Invalid YouTube URL');
        return;
    }

    const videoDetails = await fetchVideoDetails(videoId);
    if (!videoDetails) {
        alert('Failed to fetch video details. Please check the URL.');
        return;
    }

    videoDetails.category = category;

    // Add to the array (multiple videos per slot now supported)
    if (!schedule[day][time]) {
        schedule[day][time] = [];
    }
    schedule[day][time].push(videoDetails);

    renderSchedule();

    // Show success notification
    showNotification('Video added to your schedule!', 'success');

    // Check for cool notifications after adding
    setTimeout(() => checkForCoolNotifications(), 1000);

    // Reset form
    document.getElementById('addVideoForm').reset();
});

// Modal close
document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('videoModal').style.display = 'none';
    document.getElementById('videoPlayer').innerHTML = '';
});

window.addEventListener('click', (e) => {
    const modal = document.getElementById('videoModal');
    if (e.target === modal) {
        modal.style.display = 'none';
        document.getElementById('videoPlayer').innerHTML = '';
    }
});

// Edit modal event listeners
document.getElementById('editVideoForm').addEventListener('submit', handleEditSubmit);
document.getElementById('cancelEdit').addEventListener('click', closeEditModal);
document.querySelector('.edit-close').addEventListener('click', closeEditModal);

window.addEventListener('click', (e) => {
    const editModal = document.getElementById('editModal');
    if (e.target === editModal) {
        closeEditModal();
    }
});

// Week navigation event listeners
document.getElementById('prevWeek').addEventListener('click', goToPrevWeek);
document.getElementById('nextWeek').addEventListener('click', goToNextWeek);

// Initial setup
loadCurrentWeekSchedule();
updateWeekDisplay();
renderSchedule();

// Check for cool notifications on page load
setTimeout(() => checkForCoolNotifications(), 2000);

// Function to show temporary notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.className = `notification notification-${type}`;

    // Add emoji based on type
    const emojis = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️',
        fun: '🎉'
    };

    notification.innerHTML = `${emojis[type] || emojis.info} ${message}`;

    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Function to check for cool notifications
function checkForCoolNotifications() {
    const categories = ['sports', 'music', 'gaming', 'educational', 'entertainment'];
    const categoryCounts = {};

    // Count videos by category
    categories.forEach(cat => categoryCounts[cat] = 0);

    Object.values(schedule).forEach(day => {
        Object.values(day).forEach(video => {
            if (video && video.category) {
                categoryCounts[video.category] = (categoryCounts[video.category] || 0) + 1;
            }
        });
    });

    // Fun notifications for empty categories
    const funNotifications = {
        sports: [
            "🏈 Why not catch up on the latest football highlights?",
            "⚽ Missing some soccer action? Time for a match!",
            "🏀 Basketball season is heating up - add a game!",
            "🎾 Tennis anyone? The Grand Slam is calling!",
            "🏃‍♂️ Sports motivation: Add a workout video!"
        ],
        music: [
            "🎵 Your playlist is feeling lonely - add some tunes!",
            "🎸 Rock out with some guitar lessons?",
            "🎤 Karaoke time? Add a music video!",
            "🎼 Classical music for concentration?",
            "🎧 Discover new artists - your ears will thank you!"
        ],
        gaming: [
            "🎮 Game over? Add some gaming content!",
            "🕹️ Level up your knowledge with gaming tips!",
            "🎯 Esports highlights waiting to be watched!",
            "🧩 Puzzle games for brain training?",
            "🚀 Space adventure games calling your name!"
        ],
        educational: [
            "📚 Knowledge is power - add some learning content!",
            "🧠 Brain food: Science, history, or tech videos?",
            "🎓 Lifelong learning starts with one video!",
            "🔬 Curious about the universe? Space documentaries await!",
            "💡 Light bulb moments: Add educational content!"
        ],
        entertainment: [
            "🎬 Movie night? Add some entertainment!",
            "🎭 Comedy shows to brighten your day?",
            "🎪 Circus acts or magic tricks anyone?",
            "🎨 Art documentaries for creative inspiration?",
            "🎪 Entertainment extravaganza - let's add some fun!"
        ]
    };

    // Check for empty categories and show random fun notification
    const emptyCategories = categories.filter(cat => categoryCounts[cat] === 0);

    if (emptyCategories.length > 0) {
        const randomCategory = emptyCategories[Math.floor(Math.random() * emptyCategories.length)];
        const notifications = funNotifications[randomCategory];
        const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];

        setTimeout(() => showNotification(randomNotification, 'fun'), 500);
    }

    // Special notifications for milestones
    const totalVideos = Object.values(categoryCounts).reduce((sum, count) => sum + count, 0);

    if (totalVideos === 0) {
        setTimeout(() => showNotification("🎬 Your cinema is empty! Add your first video to get started!", 'fun'), 1000);
    } else if (totalVideos === 1) {
        setTimeout(() => showNotification("🌟 First video added! Your personal cinema is open!", 'success'), 1500);
    } else if (totalVideos === 5) {
        setTimeout(() => showNotification("🎉 Halfway to a full week! Keep building your schedule!", 'fun'), 1500);
    } else if (totalVideos >= 10) {
        setTimeout(() => showNotification("🏆 Cinema master! You've got quite the collection!", 'fun'), 1500);
    }

    // Time-based suggestions
    const currentHour = new Date().getHours();
    if (currentHour >= 6 && currentHour < 12 && categoryCounts.educational === 0) {
        setTimeout(() => showNotification("🌅 Morning motivation: Add some educational content to start your day right!", 'fun'), 2000);
    } else if (currentHour >= 18 && currentHour < 22 && categoryCounts.entertainment === 0) {
        setTimeout(() => showNotification("🌙 Evening entertainment: Wind down with some fun videos!", 'fun'), 2000);
    }

    // Weekend suggestions
    const currentDay = new Date().getDay();
    if (currentDay === 0 || currentDay === 6) { // Sunday = 0, Saturday = 6
        if (categoryCounts.sports === 0) {
            setTimeout(() => showNotification("🏟️ Weekend vibes: Catch up on sports highlights!", 'fun'), 2500);
        }
    }

    // Random fun facts/notifications
    if (Math.random() < 0.3) { // 30% chance
        const funFacts = [
            "🎯 Pro tip: Drag videos to reschedule them instantly!",
            "⏰ YouTube schedules help beat decision fatigue!",
            "📱 Your schedule works offline - perfect for travel!",
            "🎬 Think of this as your personal streaming service!",
            "⭐ Categories help you balance learning and entertainment!"
        ];
        const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
        setTimeout(() => showNotification(randomFact, 'info'), 3000);
    }
}