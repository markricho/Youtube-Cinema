import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Header from './components/Header';
import WeeklyGrid from './components/WeeklyGrid';
import VideoPlayer from './components/VideoPlayer';
import './App.css';

function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <div className="app">
        <Header />
        <main>
          <WeeklyGrid />
          <VideoPlayer />
        </main>
      </div>
    </DndProvider>
  );
}

export default App;
