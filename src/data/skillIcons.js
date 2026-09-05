import { FaAws } from 'react-icons/fa6'
import { IoLogoTableau } from 'react-icons/io5'
import {
  SiC,
  SiCss,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGoogle,
  SiGooglecolab,
  SiHtml5,
  SiHuggingface,
  SiJupyter,
  SiKaggle,
  SiLangchain,
  SiModelcontextprotocol,
  SiMongodb,
  SiMysql,
  SiNumpy,
  SiOllama,
  SiOpencv,
  SiOpenjdk,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiStreamlit,
  SiTailwindcss,
  SiTensorflow,
  SiYolo,
} from 'react-icons/si'
import { VscAzure, VscVscode } from 'react-icons/vsc'

// A mark for every skill: either a brand logo (`Icon`) or a short monogram (`text`)
// for concepts and tools that have no official logo. Colors are the brand hex,
// lightened where the official value is too dark to read on the site background.
export const skillMarks = {
  // Languages
  Python: { Icon: SiPython, color: '#3776AB' },
  Java: { Icon: SiOpenjdk, color: '#E76F00' },
  C: { Icon: SiC, color: '#A8B9CC' },
  SQL: { text: 'SQL', color: '#E38C00' },

  // Generative AI
  LLMs: { text: 'LLM', color: '#7C5CFF' },
  'RAG Architecture': { text: 'RAG', color: '#00E5A0' },
  'Prompt Engineering': { text: 'PE', color: '#7C5CFF' },
  Embeddings: { text: 'EMB', color: '#00E5A0' },

  // AI / ML & LLM frameworks
  PyTorch: { Icon: SiPytorch, color: '#EE4C2C' },
  TensorFlow: { Icon: SiTensorflow, color: '#FF6F00' },
  'Hugging Face': { Icon: SiHuggingface, color: '#FFD21E' },
  'Scikit-learn': { Icon: SiScikitlearn, color: '#F7931E' },
  XGBoost: { text: 'XGB', color: '#FF6B4A' },
  Ollama: { Icon: SiOllama, color: '#F3F4F6' },
  LangChain: { Icon: SiLangchain, color: '#4FD1C5' },

  // Computer vision
  OpenCV: { Icon: SiOpencv, color: '#5C3EE8' },
  'CNN Classification': { text: 'CNN', color: '#00E5A0' },
  SAM: { text: 'SAM', color: '#7C5CFF' },
  YOLO: { Icon: SiYolo, color: '#4B6BFF' },

  // Data & analytics
  Pandas: { Icon: SiPandas, color: '#E70488' },
  NumPy: { Icon: SiNumpy, color: '#4DABCF' },
  Matplotlib: { text: 'PLT', color: '#11557C' },
  Seaborn: { text: 'SNS', color: '#4DABCF' },
  'Data Cleaning': { text: 'DC', color: '#00E5A0' },
  'Feature Engineering': { text: 'FE', color: '#7C5CFF' },
  'Time Series Analysis': { text: 'TSA', color: '#FF6B4A' },

  // DevOps & cloud
  Git: { Icon: SiGit, color: '#F05032' },
  GitHub: { Icon: SiGithub, color: '#F3F4F6' },
  Docker: { Icon: SiDocker, color: '#2496ED' },
  'GitHub Actions': { Icon: SiGithubactions, color: '#2088FF' },
  AWS: { Icon: FaAws, color: '#FF9900' },
  Azure: { Icon: VscAzure, color: '#0078D4' },

  // APIs & integrations
  'REST APIs': { text: 'API', color: '#00E5A0' },
  'GitHub API': { Icon: SiGithub, color: '#F3F4F6' },
  'Google Search API': { Icon: SiGoogle, color: '#4285F4' },
  MCP: { Icon: SiModelcontextprotocol, color: '#F3F4F6' },

  // Web
  'React.js': { Icon: SiReact, color: '#61DAFB' },
  HTML5: { Icon: SiHtml5, color: '#E34F26' },
  CSS3: { Icon: SiCss, color: '#1572B6' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06B6D4' },
  FastAPI: { Icon: SiFastapi, color: '#009688' },
  Streamlit: { Icon: SiStreamlit, color: '#FF4B4B' },

  // Databases & tools
  MySQL: { Icon: SiMysql, color: '#4479A1' },
  PostgreSQL: { Icon: SiPostgresql, color: '#4169E1' },
  MongoDB: { Icon: SiMongodb, color: '#47A248' },
  'VS Code': { Icon: VscVscode, color: '#007ACC' },
  Jupyter: { Icon: SiJupyter, color: '#F37626' },
  'Google Colab': { Icon: SiGooglecolab, color: '#F9AB00' },
  Tableau: { Icon: IoLogoTableau, color: '#E97627' },
  Kaggle: { Icon: SiKaggle, color: '#20BEFF' },

  // Core CS
  'Data Structures & Algorithms': { text: 'DSA', color: '#7C5CFF' },
  OOP: { text: 'OOP', color: '#00E5A0' },
  DBMS: { text: 'DBMS', color: '#FF6B4A' },
  'Operating Systems': { text: 'OS', color: '#7C5CFF' },
  'Computer Networks': { text: 'CN', color: '#00E5A0' },
}

// Fallback for any skill added later without an entry above.
export function fallbackMonogram(name) {
  const words = name.split(/[^A-Za-z0-9]+/).filter(Boolean)

  if (words.length === 1) {
    return words[0].slice(0, words[0].length <= 4 ? 4 : 3).toUpperCase()
  }

  return words
    .slice(0, 3)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}
