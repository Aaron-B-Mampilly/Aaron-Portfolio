export const projects = [
  {
    visual: 'agents',
    tech: 'Python / React / FastAPI / LangChain / ChromaDB',
    title: 'Multi-Agent AI Meeting Assistant',
    description:
      'An end-to-end intelligent assistant system that streamlines workflow records by deploying collaborative autonomous agents to parse meeting records, cross-verify guidelines, and compose artifacts.',
    features: [
      'Implemented 9 coordinated agents managing compliance, summary, contradiction checking, and automated follow-ups.',
      'Built a secure RAG-based search pipeline with ChromaDB and Ollama embeddings.',
    ],
    repoUrl: 'https://github.com/aaron-b-mampilly',
  },
  {
    visual: 'forecast',
    tech: 'Python / Scikit-learn / Streamlit / PostgreSQL / Plotly',
    title: 'Stock Analytics & Support System',
    description:
      'A predictive and visualization platform that captures historical stock files to run pattern matching, predict prices, and output quantitative indicators.',
    features: [
      'Utilized time-series forecasting, rolling index metrics, and ML feature tuning with Scikit-learn.',
      'Engineered an interactive Streamlit UI dashboard with Plotly charts and automated Buy/Hold/Sell advice signals.',
    ],
    repoUrl: 'https://github.com/aaron-b-mampilly',
  },
]
