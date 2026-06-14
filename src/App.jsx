import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTask } from './taskSlice';
import './App.css';

function App() {
  const [taskInput, setTaskInput] = useState('');
  
  // REQUIREMENT 6: Hook accessors to dispatch actions and pull down live data updates
  const dispatch = useDispatch();
  const taskList = useSelector((state) => state.tasks.list);

  const handleSubmit = (e) => {
    e.preventDefault();

    // REQUIREMENT 7: Prevent adding empty or whitespace-only tasks
    if (taskInput.trim() === '') {
      alert('A true pirate does not post empty logs! Enter a task.');
      return;
    }

    // REQUIREMENT 4: Dispatch data bundle into Redux engine pipeline
    dispatch(addTask(taskInput.trim()));
    setTaskInput(''); // Clear field state cleanly
  };

  return (
    <div className="ship-container">
      {/* Official Straw Hat Crew Icon Vector */}
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/2/2b/Mugiwaras_jolly_roger.svg" 
        alt="Straw Hat Jolly Roger" 
        className="jolly-roger-icon"
      />
      <h1 className="crew-title">GRAND LINE QUESTS</h1>
      <p style={{ color: '#fff', fontSize: '0.9rem', marginBottom: '25px', letterSpacing: '2px', textShadow: '1px 1px 4px #000' }}>
        CAPTAIN'S REDUX SYSTEM LOGS
      </p>

      {/* REQUIREMENT 4: User Action Input Form Controls */}
      <div className="command-deck">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="pirate-input"
            placeholder="Log new mission or bounty..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
          <button type="submit" className="pirate-btn">POST</button>
        </form>
      </div>

      {/* REQUIREMENT 5: Display all added structural array items onto screen */}
      <div className="bounty-board">
        {taskList.map((task, index) => (
          <div key={task.id} className="wanted-poster">
            <h2 className="wanted-header">WANTED</h2>
            <div className="poster-photo-frame">
              <span className="task-desc">“ {task.text} ”</span>
            </div>
            <span className="bounty-currency">
              ฿ {(index + 1) * 30},000,000 -
            </span>
          </div>
        ))}
      </div>

      {taskList.length === 0 && (
        <p style={{ color: '#f4ecd8', fontStyle: 'italic', marginTop: '40px', textShadow: '1px 1px 2px #000' }}>
          The bounty board is cleared. Set sail for the next island!
        </p>
      )}
    </div>
  );
}

export default App;