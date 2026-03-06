import logo from './logo.svg';
import './App.css';
import Poll from './Poll';
import PollPractise from './PollPractise';

function App() {
  return (
    <div className="App">
       {/* <Poll
      question="Which frontend framework do you prefer?"
      options={["React", "Vue", "Angular"]}
    /> */}

    <PollPractise question="Which frontend framework do you prefer?" options={["React", "Vue", "Angular"]}/>
    </div>
  );
}

export default App;
