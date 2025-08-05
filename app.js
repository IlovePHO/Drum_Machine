const { useState, useEffect } = React;

const bank = [
  {
    keyCode: 81,
    keyTrigger: "Q",
    id: "Heater-1",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3",
  },
  {
    keyCode: 87,
    keyTrigger: "W",
    id: "Heater-2",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3",
  },
  {
    keyCode: 69,
    keyTrigger: "E",
    id: "Heater-3",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3",
  },
  {
    keyCode: 65,
    keyTrigger: "A",
    id: "Heater-4",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3",
  },
  {
    keyCode: 83,
    keyTrigger: "S",
    id: "Clap",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3",
  },
  {
    keyCode: 68,
    keyTrigger: "D",
    id: "Open-HH",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3",
  },
  {
    keyCode: 90,
    keyTrigger: "Z",
    id: "Kick-n-Hat",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3",
  },
  {
    keyCode: 88,
    keyTrigger: "X",
    id: "Kick",
    url: "https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3",
  },
  {
    keyCode: 67,
    keyTrigger: "C",
    id: "Closed-HH",
    url: "https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3",
  },
];

function DrumPad({ clip, playSound }) {
  const handleClick = () => {
    playSound(clip.keyTrigger, clip.id);
  };

  return (
    <div
      className="drum-pad"
      id={clip.id}
      onClick={handleClick}
      tabIndex="0"
      aria-label={`Play sound ${clip.id}`}
    >
      {clip.keyTrigger}
      <audio
        className="clip"
        id={clip.keyTrigger}
        src={clip.url}
      ></audio>
    </div>
  );
}

function DrumMachine() {
  const [display, setDisplay] = useState("Press a key");

  const playSound = (selector, id) => {
    const audio = document.getElementById(selector);
    if (!audio) return;
    audio.currentTime = 0;
    audio.play();
    setDisplay(id);
  };

  const handleKeyDown = (e) => {
    const clip = bank.find((c) => c.keyCode === e.keyCode);
    if (clip) {
      playSound(clip.keyTrigger, clip.id);
    }
  };

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div id="drum-machine">
      <div id="display">{display}</div>
      <div className="pad-container" style={{ marginTop: "15px" }}>
        {bank.map((clip) => (
          <DrumPad key={clip.id} clip={clip} playSound={playSound} />
        ))}
      </div>
    </div>
  );
}

ReactDOM.render(<DrumMachine />, document.getElementById("drum-machine"));
