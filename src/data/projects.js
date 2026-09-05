export const projects = [
  {
    visual: 'agents',
    tech: 'Python / React.js / FastAPI / LangChain / Ollama / ChromaDB',
    title: 'Multi-Agent AI Meeting Assistant',
    description:
      'An end-to-end intelligent assistant system that streamlines workflow records by deploying collaborative autonomous agents to parse meeting records, cross-verify guidelines, and compose artifacts.',
    features: [
      'Designed a 9-agent AI system automating meeting summarization, action item extraction, compliance checking, and follow-up email generation.',
      'Implemented a RAG-based pipeline using ChromaDB and Ollama with cross-session memory and a React-FastAPI dashboard for real-time insights.',
    ],
    repoUrl: 'https://github.com/aaron-b-mampilly',
  },
  {
    visual: 'forecast',
    tech: 'Python / Scikit-learn / Streamlit / PostgreSQL / Plotly',
    title: 'AI-Powered Stock Analytics and Decision Support System',
    description:
      'A predictive and visualization platform that captures historical market data to run pattern matching, forecast prices, and output quantitative indicators.',
    features: [
      'Developed a machine learning platform to predict stock prices using historical market data sourced from Yahoo Finance, applying feature engineering and time-series analysis techniques.',
      'Created an interactive analytics dashboard visualizing forecasts, technical indicators, and AI-driven Buy/Hold/Sell recommendations.',
    ],
    repoUrl: 'https://github.com/aaron-b-mampilly',
  },
]
