const projects = [
  {
    name: "Bengaluru Rental Price Predictor",
    period: "Jan – May 2026",
    stack: "Python, XGBoost, SHAP, FastAPI, Docker",
    description:
      "End-to-end regression pipeline on 3,000 listings; engineered 24 features (log-target transform, inverse-distance proximity, locality-tier ordinal encoding, tier × furnishing interaction terms). Benchmarked Ridge, Random Forest, and XGBoost; tuned via RandomizedSearchCV achieving R² = 0.938, MAPE = 10.3%, a 14% error reduction over the Ridge baseline. Used SHAP for feature-attribution analysis and deployed as a containerized REST API with 24 pytest tests.",
    link: "https://github.com/arnavja/-blr-rental-predictor",
  },
  {
    name: "SentinelBrief",
    period: "Jun 2026",
    stack: "FastAPI, Next.js, PostgreSQL, Redis, Docker",
    description:
      "Fault-tolerant multi-agent competitive intelligence pipeline. Redis checkpoint store persists agent state after each node, enabling crash-resume without re-executing completed work. Fans out 5 concurrent fetchers (asyncio.gather) with per-source timeout isolation, automatic LLM-provider failover, and SSE progress streaming. A confidence-scoring layer tags every synthesized claim as verified/inferred/unverified against source data.",
    link: "https://github.com/arnavja/DevNetwork",
  },
  {
    name: "Adaptive Traffic Signal Control",
    period: "Jan – May 2026",
    stack: "Python, PyTorch, Gymnasium",
    description:
      "Multi-agent system where 4 independent DQN agents (prioritized experience replay, dueling Q-networks) coordinate a traffic grid via environment-mediated signals only, achieving +5.4% throughput over optimized baselines. GPU-accelerated training pipeline over 500 episodes; agents converged to an emergent equilibrium (avg queue ~30–50 vs. 135 at bottleneck).",
    link: "https://github.com/arnavja/adaptive-traffic-signal-rl",
  },
  {
    name: "SRIP — Shoreline & Crowd Analysis",
    period: "May 2026 – Present",
    stack: "YOLOv8-seg, RT-DETR, Google Earth Engine",
    description:
      "Research internship at GVCL, IIIT-B. Built a dual-track shoreline extraction pipeline combining classical statistical thresholding (NDWI + Otsu on Sentinel-2 imagery) with a fine-tuned YOLOv8-seg model. Separately engineered a multi-detector crowd-counting ensemble (YOLOv8 + RT-DETR + HF-DETR) via tiled inference and IoU-based consensus, calibrated against hand-annotated frames.",
    link: "https://github.com/arnavja/gvcl_srip_cv_beach_crowd_counting_shoreline_detection",
  },
];

const skills = {
  "Quantitative & ML": ["Regression", "XGBoost", "scikit-learn", "PyTorch", "SHAP", "Feature Engineering"],
  "Data & Languages": ["Python", "SQL", "C++", "Pandas", "NumPy", "JavaScript/TypeScript"],
  "Systems & Infrastructure": ["PostgreSQL", "Redis", "Docker", "Git", "REST APIs", "FastAPI"],
  "Testing & Deployment": ["pytest", "Render", "Vercel", "CI/CD"],
};

const achievements = [
  "JEE Mains: All India Rank 10,763 out of 1.4M+ candidates (top 0.77%)",
  "Codeforces: Maximum rating 1342 (Pupil)",
  "CodeChef: Highest rating 1480 (2★)",
  "Gridlock 2.0: Selected for Phase 2 of Flipkart's national-level hackathon",
];

export default function Home() {
  return (
    <main className="flex-1 bg-neutral-50 text-neutral-900">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <section id="hero">
          <h1 className="text-3xl font-semibold tracking-tight">Arnav Jain</h1>
          <p className="mt-2 text-neutral-600">
            B.Tech, Data Science &amp; Artificial Intelligence — IIIT Bangalore, Class of 2028
          </p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <a className="underline underline-offset-2" href="mailto:arnavjain17032006@gmail.com">
              arnavjain17032006@gmail.com
            </a>
            <a className="underline underline-offset-2" href="https://github.com/arnavja" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              className="underline underline-offset-2"
              href="https://www.linkedin.com/in/arnav-jain-834a0231b"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a className="underline underline-offset-2" href="/Arnav_Jain_Resume.pdf" download>
              Download Resume
            </a>
          </div>
        </section>

        <section id="projects" className="mt-16">
          <h2 className="text-lg font-semibold tracking-tight">Projects</h2>
          <div className="mt-6 space-y-8">
            {projects.map((project) => (
              <article key={project.name} className="border-t border-neutral-200 pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-medium">
                    <a href={project.link} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                      {project.name}
                    </a>
                  </h3>
                  <span className="text-sm text-neutral-500">{project.period}</span>
                </div>
                <p className="mt-1 text-sm text-neutral-500">{project.stack}</p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="mt-16">
          <h2 className="text-lg font-semibold tracking-tight">Skills</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-sm font-medium text-neutral-500">{category}</h3>
                <p className="mt-1 text-sm text-neutral-700">{items.join(", ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="achievements" className="mt-16">
          <h2 className="text-lg font-semibold tracking-tight">Achievements</h2>
          <ul className="mt-6 space-y-2 text-sm text-neutral-700">
            {achievements.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-neutral-400">—</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="mt-16 border-t border-neutral-200 pt-6">
          <h2 className="text-lg font-semibold tracking-tight">Contact</h2>
          <p className="mt-2 text-sm text-neutral-700">
            <a className="underline underline-offset-2" href="mailto:arnavjain17032006@gmail.com">
              arnavjain17032006@gmail.com
            </a>{" "}
            · +91 70429 15366
          </p>
        </section>
      </div>
    </main>
  );
}
