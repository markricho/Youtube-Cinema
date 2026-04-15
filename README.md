# YouTube Viewing Schedule

A clean, focused web application that allows you to create a personalized YouTube viewing schedule, just like booking movie tickets at a cinema. Plan your video watching across the week with specific days and times.

## Features

### 📅 Weekly Schedule
- **7-Day Grid**: Organize your viewing from Monday to Sunday
- **Time Slots**: Schedule videos from 8:00 AM to 10:00 PM
- **Multiple Videos per Slot**: Add multiple videos to the same time slot
- **Compact Layout**: Videos display in rows with title on left, thumbnail on right
- **Visual Layout**: Cinema-style schedule display

### 🎥 YouTube Integration
- **Easy Video Addition**: Paste YouTube URLs to add videos
- **Automatic Details**: Fetches video title and thumbnail automatically
- **Embedded Playback**: Click on scheduled videos to watch directly

### 🏷️ Video Categories
- **Categorize Videos**: Tag videos as Entertainment, Sports, Music, Educational, Gaming, News, Informative, or Other
- **Visual Badges**: Category labels displayed on video thumbnails
- **Better Organization**: Find videos by type easily

### ✏️ Edit, Duplicate & Remove
- **Edit Videos**: Change time, day, or category of scheduled videos
- **Duplicate Videos**: Create copies of videos in the same time slot
- **Remove Videos**: Delete videos from your schedule
- **Flexible Planning**: Adjust your viewing schedule as needed

### 💾 Local Storage
- **Persistent Schedule**: Your schedule is saved locally in your browser
- **No Account Required**: Everything works offline
- **Data Privacy**: Your viewing preferences stay on your device

### 🎨 Clean UI
- **Modern Design**: Clean, colorful interface with smooth animations
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Modal Video Player**: Full-screen video playback

## How to Use

1. **Add a Video**:
   - Paste a YouTube video URL
   - Select a category (Entertainment, Sports, Music, etc.)
   - Select the day of the week
   - Choose a time slot
   - Click "Add Video"

2. **View Schedule**:
   - Browse your weekly schedule
   - Click on any video to watch it
   - Category badges show on each video

3. **Edit Videos**:
   - Hover over a video to see Edit/Duplicate/Remove buttons
   - Click "Edit" to change day, time, or category
   - Click "Duplicate" to create a copy in the same time slot
   - Click "Remove" to delete from schedule

4. **Manage Schedule**:
   - Videos are saved automatically
   - All changes persist in your browser

## Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **API**: YouTube oEmbed API (no API key required)
- **Storage**: Browser localStorage
- **Responsive**: Mobile-first design

## Deployment

This is a static web application that can be deployed to any web server or hosting service like:
- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting

Simply upload the HTML, CSS, and JS files to your hosting provider.
- **Finance**: Manage money and build wealth
- **Career**: Advance professionally and find fulfillment
- **Mindfulness**: Practice presence and reduce stress

## Getting Started

1. **Open the Application**:
   - Simply open `index.html` in your web browser
   - No installation or setup required

2. **Explore Tips**:
   - Browse the home page for all available tips
   - Use the search bar to find specific topics
   - Filter by category using the dropdown menu

3. **Daily Routine**:
   - Check the daily tip each morning for inspiration
   - Mark tips as read to track your progress
   - Add favorite tips to your personal collection

4. **Personal Growth**:
   - Write in your journal regularly
   - Add custom tips based on your experiences
   - Monitor your weekly progress

## Browser Compatibility

- **Chrome**: Fully supported (recommended)
- **Firefox**: Fully supported
- **Safari**: Fully supported
- **Edge**: Fully supported
- **Mobile Browsers**: Responsive design works on all modern mobile browsers

## Privacy & Security

- **No Data Collection**: All data stays on your device
- **No Account Required**: Use immediately without registration
- **Local Storage Only**: Your information is never sent to servers
- **Export Capability**: Backup your data anytime

## Contributing

Feel free to suggest new tips or features by modifying the `defaultTips` array in `script.js` and submitting improvements.

## License

This project is open source and available under the MIT License.
   - The key is only used for API calls and not stored

## Technical Details

## How to Use

1. **Add a Meal**:
   - Select a preset meal from the dropdown (optional).
   - Enter a meal name and ingredients (one per line).
   - Choose the meal type (breakfast, lunch, dinner, snacks).
   - Select the day of the week.
   - Click "Add Meal".

2. **AI Meal Suggestions**:
   - Click "AI Meal Suggest" to open the suggestion wizard.
   - Enter your OpenAI API key (get one from [OpenAI Platform](https://platform.openai.com/api-keys)).
   - Answer questions about cuisine preferences, dietary restrictions, preferred protein, ingredients to avoid, and meal type.
   - Click "Get Suggestions" to generate AI-powered meal recommendations using GPT neural networks.
   - The AI will create original meal ideas tailored to your preferences.
   - Click "Add to Plan" on any suggestion to add it to your meal planner.

3. **Edit a Meal**:
   - Click on any filled meal slot to load it into the form for editing.

4. **Remove a Meal**:
   - Click the "×" button on a filled meal slot.

5. **Generate Grocery List**:
   - Click "Generate Grocery List" to compile all ingredients from your planned meals.
   - Remove individual items from the list as needed.
   - Clear the entire list when done.

6. **Navigate Weeks**:
   - Use the arrow buttons to move to previous or next weeks.

## Technical Details

- Built with HTML, CSS, and JavaScript
- Uses localStorage for data persistence
- Responsive design that works on desktop and mobile
- No external dependencies required

## Opening the App

Simply open `index.html` in your web browser to start using the meal planner.