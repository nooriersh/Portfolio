
import { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Circle } from 'lucide-react';
import '../styles/terminal.css';

const commands = {
  help: {
    title: 'Available commands',
    lines: [
      'help       — Show available commands',
      'about      — Learn about this developer',
      'skills     — Display technical skills',
      'projects   — Display selected projects',
      'contact    — Show contact information',
      'clear      — Clear the terminal',
      'whoami     — Display current user',
      'date       — Display the current date'
    ]
  },
  about: {
    title: 'About',
    lines: [
      'Aanya Sharma',
      'Computer Science student and aspiring developer.',
      'Interested in building useful, thoughtful digital experiences.',
      'Currently learning, experimenting and building projects.'
    ]
  },
  skills: {
    title: 'Technical skills',
    lines: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Java',
      'Git & GitHub',
      'Problem Solving'
    ]
  },
  projects: {
    title: 'Selected projects',
    lines: [
      '01. Developer Portfolio',
      '02. To-Do List',
      '03. Student Management System',
      '',
      'Visit the Projects section to explore more.'
    ]
  },
  contact: {
    title: 'Contact',
    lines: [
      'Interested in collaborating or connecting?',
      'Visit the Contact section of this portfolio.'
    ]
  },
  whoami: {
    title: 'Current user',
    lines: ['guest@aanya-portfolio']
  },
  date: {
    title: 'System date',
    lines: [new Date().toLocaleDateString()]
  }
};

const initialOutput = [
  {
    type: 'system',
    text: 'AANYA.DEV — Interactive Terminal v1.0'
  },
  {
    type: 'system',
    text: 'A simulated terminal. No system commands are executed.'
  },
  {
    type: 'system',
    text: 'Type "help" to see the available commands.'
  }
];

function Terminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState(initialOutput);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  function executeCommand(rawCommand) {
    const command = rawCommand.trim().toLowerCase();

    if (!command) return;

    const newHistory = [
      ...history,
      { type: 'command', text: rawCommand }
    ];

    if (command === 'clear') {
      setHistory([]);
      setInput('');
      setCommandHistory((prev) => [...prev, rawCommand]);
      setHistoryIndex(-1);
      return;
    }

    if (commands[command]) {
      const result = commands[command];

      newHistory.push({
        type: 'heading',
        text: result.title
      });

      result.lines.forEach((line) => {
        newHistory.push({
          type: 'output',
          text: line
        });
      });
    } else {
      newHistory.push({
        type: 'error',
        text: `Command not found: ${command}`
      });

      newHistory.push({
        type: 'system',
        text: 'Type "help" to see available commands.'
      });
    }

    setHistory(newHistory);
    setCommandHistory((prev) => [...prev, rawCommand]);
    setHistoryIndex(-1);
    setInput('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    executeCommand(input);
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowUp') {
      event.preventDefault();

      if (commandHistory.length === 0) return;

      const nextIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(nextIndex);
      setInput(commandHistory[nextIndex]);
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();

      if (historyIndex === -1) return;

      const nextIndex = historyIndex + 1;

      if (nextIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
    }
  }

  return (
    <main className="terminal-page">
      <section className="terminal-intro">
        <span className="terminal-eyebrow">
          <TerminalIcon size={15} />
          INTERACTIVE EXPERIENCE
        </span>

        <h1>
          Behind the
          <span> interface.</span>
        </h1>

        <p>
          A little command-line experience. Explore the portfolio
          using a few simple commands.
        </p>
      </section>

      <section className="terminal-window-section">
        <div className="terminal-window">
          <div className="terminal-titlebar">
            <div className="terminal-window-controls">
              <Circle size={11} fill="#FF5948" color="#FF5948" />
              <Circle size={11} fill="#E9DF4A" color="#E9DF4A" />
              <Circle size={11} fill="#70C98B" color="#70C98B" />
            </div>

            <div className="terminal-window-title">
              <TerminalIcon size={13} />
              guest@aanya-portfolio: ~
            </div>

            <span className="terminal-version">v1.0</span>
          </div>

          <div
            className="terminal-screen"
            onClick={() => inputRef.current?.focus()}
          >
            <div className="terminal-output">
              {history.map((item, index) => (
                <div
                  key={`${index}-${item.text}`}
                  className={`terminal-line terminal-${item.type}`}
                >
                  {item.type === 'command' && (
                    <span className="terminal-prompt">
                      guest@aanya:~$
                    </span>
                  )}
                  {item.text}
                </div>
              ))}

              <form
                className="terminal-input-line"
                onSubmit={handleSubmit}
              >
                <span className="terminal-prompt">
                  guest@aanya:~$
                </span>

                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  autoComplete="off"
                  spellCheck="false"
                  aria-label="Enter a terminal command"
                  placeholder="type a command..."
                />
              </form>

              <div ref={terminalEndRef} />
            </div>
          </div>

          <div className="terminal-statusbar">
            <span>
              <Circle size={7} fill="#70C98B" color="#70C98B" />
              SIMULATED ENVIRONMENT
            </span>
            <span>UTF-8</span>
          </div>
        </div>

        <div className="terminal-hint">
          <span>TRY THESE</span>
          {['help', 'about', 'skills', 'projects', 'contact'].map(
            (command) => (
              <button
                key={command}
                type="button"
                onClick={() => executeCommand(command)}
              >
                {command}
              </button>
            )
          )}
        </div>
      </section>

      <section className="terminal-note">
        <span>NOTE</span>
        <p>
          This is a frontend simulation created for exploration.
          Commands are predefined and do not interact with your
          computer's operating system.
        </p>
      </section>
    </main>
  );
}

export default Terminal;
