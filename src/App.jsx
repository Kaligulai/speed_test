import Player from './components/Player.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <TimerChallenge title="Easy Challenge" targetTime={1} />
        <TimerChallenge title="Not Easy Challenge" targetTime={5} />
        <TimerChallenge title="Getting tought" targetTime={10} />
        <TimerChallenge title="Pros Only" targetTime={15} />

      
      </div>
    </>
  );
}

export default App;
