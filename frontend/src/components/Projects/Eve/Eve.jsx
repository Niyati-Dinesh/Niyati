import "./eve.css";
import eve2 from "/eve/evec2.png";
import sysarc from "/eve/sysarc.png";
import eve4 from "/eve/evec4.png";
import eve5 from "/eve/agent.png";

/*
  E.V.E. case study.

  IMAGES: every image slot is <Shot alt="..." src="" />.
  Put your path in src when you have the file. Until then the slot shows as a grey box.
  (evec1.png and evec3.png are not used yet: drop them into any Shot below.)
*/

/* Image slot: plain <img> when src is set, grey box when empty. */
function Shot({ alt, src = "", className = "" }) {
  return src ? (
    <img className={`eve-shot ${className}`} alt={alt} src={src} />
  ) : (
    <div
      className={`eve-shot ${className}`}
      role="img"
      aria-label={alt}
      data-label={alt}
    />
  );
}

const WORKERS = [
  {
    name: "Worker-Coding",
    port: ":5001",
    model: "kimi-k2.5 → Groq llama-3.3-70b → NVIDIA",
    job: "Writes and debugs code, and generates images.",
  },
  {
    name: "Worker-Documentation",
    port: ":5002",
    model: "gemma3:27b → Groq llama-3.3-70b",
    job: "Writes documents and exports them as PDF or DOCX.",
  },
  {
    name: "Worker-Analysis",
    port: ":5003",
    model: "qwen3.5:397b → Groq llama-3.3-70b",
    job: "Handles reasoning, analysis, research and image understanding.",
  },
  {
    name: "Operator-Alpha",
    port: ":5007",
    model: "kimi-k2.5 (agentic, with tools)",
    job: "Reads and writes files, runs commands and searches the web.",
  },
];

const SUBSYSTEMS = [
  ["IntelligentRouter", "Classifies each task and sends it to the master or a worker."],
  ["TaskPlanner", "Breaks complex requests into ordered sub-tasks."],
  ["AnswerValidator", "Scores every answer out of 10 and retries below 6."],
  ["ConversationMemory", "Keeps a rolling summary so long chats stay coherent."],
  ["WorkerHealthMonitor", "Tracks each worker as healthy, degraded or dead."],
  ["PerformanceTracker", "Learns which worker performs best for each capability."],
  ["AgentQueueManager", "One FIFO queue per capability, with work-stealing."],
  ["ResponseCache", "1-hour cache, scoped per user so nothing leaks across accounts."],
];

const STEPS = [
  ["Plan", "The TaskPlanner turns one big request into ordered sub-tasks."],
  ["Route", "The router picks a worker using health and past performance."],
  ["Validate", "The validator scores the answer out of 10."],
  ["Retry or return", "Below 6 triggers a retry. Otherwise the answer goes back to the chat."],
];

const FRONTEND = [
  ["Chat", "Markdown replies, file upload, streaming responses and feedback."],
  ["Agent Terminal", "A live feed of what each worker is doing."],
  ["Master Dashboard", "System health, worker status and performance."],
  ["Auth and profile", "Login, email verification, password reset, avatar."],
];

const STACK = [
  ["Backend", "Python, FastAPI, Uvicorn, Pydantic"],
  ["Frontend", "React 19, Vite 7, TailwindCSS v4, React Router v7"],
  ["AI", "Ollama Cloud, Groq, Kimi, Gemma, Qwen, NVIDIA NIM, Pollinations (Flux)"],
  ["Data", "PostgreSQL (Aiven)"],
  ["Infra", "Docker Compose, Nginx, Prometheus, Grafana"],
  ["Security", "JWT in HTTP-only cookies, bcrypt, internal API key"],
];

const FLOW = [
  ["React app", "You ask for something"],
  ["FastAPI", "Checks who you are"],
  ["Master controller", "Plans and routes", true],
  ["Worker", "Does the task"],
  ["Validator", "Scores the answer"],
];

/* ---------- Layout helpers ---------- */

function LightBG({ id, children }) {
  return (
    <section id={id} className="light-bg">
      {children}
    </section>
  );
}

function DarkBG({ id, children }) {
  return (
    <section id={id} className="dark-bg">
      {children}
    </section>
  );
}

/* Two-line title on the left half, body on the right half */
function HorHeader({ top, bottom, body }) {
  return (
    <div className="container-1200 mb-64">
      <div className="col-8-grid">
        <div className="span-4 case-section-title-cont eve-title-pad">
          <h2>{top}</h2>
          <h2>{bottom}</h2>
        </div>
        <div className="span-4">{body && <p>{body}</p>}</div>
      </div>
    </div>
  );
}

/* Grid of h3 + p blocks (no dividers, no stacking) */
function Items({ cols = 2, last = false, children }) {
  return (
    <div className={`container-1200${last ? "" : " mb-64"}`}>
      <div className={`eve-items col-${cols}-grid`}>{children}</div>
    </div>
  );
}

function Item({ title, tag, desc, note }) {
  return (
    <div className="span-1">
      <h3>
        {title}
        {tag && <span className="eve-tag">{tag}</span>}
      </h3>
      <p>{desc}</p>
      {note && <p className="eve-note">{note}</p>}
    </div>
  );
}

/* Header: cover image, then title + subtitle, blurb with Problem | Outcome,
   and Role / Timeline / Team in the right column. */
function CaseHeader({
  headerImage,
  title,
  subtitle,
  blurb,
  problem,
  outcome,
  role,
  time,
  team,
}) {
  return (
    <>
      <div className="cs-header">
        <Shot alt="E.V.E. project cover" src={headerImage} className="cs-cover" />
      </div>

      <div className="case-info col-4-grid container-1200">
        <div className="span-4 mb-32">
          <h1>{title}</h1>
          <h2 className="subtitle">{subtitle}</h2>
        </div>

        <div className="span-3">
          <div className="blurb">
            <p>{blurb}</p>
          </div>

          <div className="col-2-grid">
            <div className="span-1">
              <h3>Problem</h3>
              <p>{problem}</p>
            </div>
            <div className="span-1">
              <h3>Outcome</h3>
              <p>{outcome}</p>
            </div>
          </div>
        </div>

        <div className="tools span-1">
          <div>
            <h3>Role</h3>
            <p>{role}</p>
          </div>
          <div>
            <h3>Timeline</h3>
            <p>{time}</p>
          </div>
          <div>
            <h3>Team</h3>
            <p>{team}</p>
          </div>
        </div>
      </div>
    </>
  );
}

function Eve() {
  return (
    <div className="eve-case">
      <CaseHeader
        headerImage={eve2}
        title="Execution versatility engine"
        subtitle="an AI system that routes each task to the right specialist worker"
        blurb="E.V.E. is a distributed, multi-worker AI engine. You ask for something in a chat; it decides whether the request is code, a document, analysis or a hands-on file task, then sends it to a worker that is built for that job and checks the answer before returning it."
        problem="Most AI tools put one model behind one chat box. Different tasks need different models, and a single model or provider going down breaks everything. How can we pick the right model for each task and keep working when one fails?"
        outcome="A working system with a FastAPI gateway, a master controller that plans, routes and validates, four specialist workers that run on separate machines, a React dashboard and a monitoring stack, all started with one script."
        role="Frontend developer"
        time="January 2026 - April 2026"
        team="2 frontend developers, 2 backend developers"
      />

      {/* Hero visual: request flow */}
      <div className="eve-hero">
        <div className="eve-flow" aria-label="Request flow through E.V.E.">
          {FLOW.map(([name, desc, strong], i) => (
            <div className="eve-flow-step" key={name} style={{ display: "contents" }}>
              {i > 0 && <div className="eve-arrow" aria-hidden="true" />}
              <div className={`eve-node${strong ? " eve-node-strong" : ""}`}>
                <h3>{name}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture */}
      <LightBG id="architecture">
        <HorHeader
          top="Designing a"
          bottom="system with one brain"
          body="Everything goes through a single master controller. The browser never talks to a worker directly. The API gateway authenticates the user and passes the task to the master with an internal key, and the master decides what happens next."
        />

        <div className="container-1200 mb-64">
          <Shot alt="System architecture diagram" src={sysarc} />
        </div>

        <Items cols={2} last>
          {SUBSYSTEMS.map(([name, desc]) => (
            <Item key={name} title={name} desc={desc} />
          ))}
        </Items>
      </LightBG>

      {/* Feature 1 */}
      <DarkBG id="feature-1">
        <HorHeader
          top="Feature #1"
          bottom="Routing to specialist workers"
          body="Each worker has its own model, its own job and its own fallbacks. If the main model is unavailable, the worker drops to Groq automatically, so the person using the app never sees an outage."
        />

        <Items cols={2} last>
          {WORKERS.map((w) => (
            <Item
              key={w.name}
              title={w.name}
              tag={w.port}
              desc={w.job}
              note={w.model}
            />
          ))}
        </Items>
      </DarkBG>

      {/* Feature 2 */}
      <LightBG id="feature-2">
        <HorHeader
          top="Feature #2"
          bottom="Planning and quality checks"
          body="Complex requests are split into steps, and each step goes to the best worker in order. Every answer is scored before it reaches the user, and weak answers are retried."
        />

        <div className="container-1200 mb-64">
          <Shot alt="Chat answer after validation" src={eve4} />
        </div>

        <Items cols={4} last>
          {STEPS.map(([name, desc]) => (
            <Item key={name} title={name} desc={desc} />
          ))}
        </Items>
      </LightBG>

      {/* Feature 3 */}
      <DarkBG id="feature-3">
        <HorHeader
          top="Feature #3"
          bottom="An agent that works on your files"
          body="Operator-Alpha can read and write files, run commands and search the web. The same engine also ships as eve-code, a command-line coding agent that runs fully on your own machine through Ollama."
        />

        <div className="container-1200">
          <div className="eve-items col-2-grid">
            <div className="span-1">
              <pre className="eve-code" aria-label="eve-code commands">
{`# local model
python eve-code/main.py

# Ollama Cloud
python eve-code/main.py --cloud

# extended context
python eve-code/main.py --deep`}
              </pre>
            </div>
            <div className="span-1">
              <h3>Safe by default</h3>
              <p>
                Uploads are limited to 10 MB with an allowed file-type list. Each
                conversation gets a 20-file workspace that cleans itself up after
                24 hours, and generated PDFs and DOCX files are removed on the
                same schedule.
              </p>
            </div>
          </div>
        </div>
      </DarkBG>

      {/* Feature 4 */}
      <LightBG id="feature-4">
        <HorHeader
          top="Feature #4"
          bottom="A dashboard to see inside the system"
          body="A multi-agent system is hard to trust if you cannot see it work. The frontend shows what each worker is doing, and Prometheus and Grafana track health over time."
        />

        <div className="container-1200 mb-64">
          <Shot alt="E.V.E. dashboard showing worker status and health" src={eve5} />
        </div>

        <Items cols={2} last>
          {FRONTEND.map(([name, desc]) => (
            <Item key={name} title={name} desc={desc} />
          ))}
        </Items>
      </LightBG>

      {/* Stack */}
      <LightBG id="stack">
        <div className="container-1200">
          <div className="col-8-grid">
            <div className="span-3 case-section-title-cont eve-title-pad">
              <h2>Built with</h2>
              <h2>a production-style stack</h2>
              <p className="mt-16">
                E.V.E. is an ongoing research and development project, so the
                architecture keeps evolving.
              </p>
            </div>
            <div className="span-5">
              <div className="eve-stack col-2-grid">
                {STACK.map(([group, list]) => (
                  <div className="span-1" key={group}>
                    <h3>{group}</h3>
                    <div className="eve-chips">
                      {list.split(", ").map((item) => (
                        <span className="eve-chip" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </LightBG>
    </div>
  );
}

export default Eve;