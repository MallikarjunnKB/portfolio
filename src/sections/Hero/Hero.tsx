import { profile } from '../../data'

export function Hero() {
  return (
    <div className="wrap">
      <div className="hero">
        <div>
          <h1>AI chatbots that answer from your documents, in an interface people enjoy using.</h1>
          <p className="lead">
            I’m Mallikarjun, a software engineer in Bengaluru with nine years of experience. I build
            React and Next.js front-ends and the RAG and chatbot systems behind them, using Python,
            LangChain and LangGraph.
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">See my projects</a>
            <a className="btn ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
              View GitHub
            </a>
          </div>
          <p className="meta">Based in {profile.location}</p>
        </div>

        <div>
          <div
            className="chat"
            role="img"
            aria-label="Sample chatbot conversation: a visitor asks about Saturday timings and the bot answers with a cited source"
          >
            <div className="chat-top">
              <span>Clinic assistant</span>
              <span>Answers from your files</span>
            </div>
            <div className="msg user">Are you open on Saturdays?</div>
            <div className="msg bot">
              Yes, we’re open from 9 am to 1 pm on Saturdays. Booking ahead is recommended for check-ups.
              <br />
              <span className="src">clinic-faq.pdf, page 2</span>
            </div>
            <div className="msg bot" style={{ marginBottom: 0 }}>
              <div className="typing" aria-hidden="true"><i /><i /><i /></div>
            </div>
          </div>
          <p className="note">Sample conversation. Live demos are coming soon.</p>
        </div>
      </div>
    </div>
  )
}