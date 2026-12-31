export type Language = 'en' | 'ja';

export interface ResumeDoc {
  id: 'en' | 'rirekisho' | 'shokumu';
  href: string;
  filename: string;
  badge: { en: string; ja: string };
  title: { en: string; ja: string };
  subtitle: { en: string; ja: string };
  pages: { en: string; ja: string };
}

export interface PipelineStage {
  id: string;
  index: string;
  label: { en: string; ja: string };
  shortRole: { en: string; ja: string };
  title: { en: string; ja: string };
  description: { en: string; ja: string };
  impact: { en: string; ja: string };
  tools: string[];
  snippet: string;
}

export interface ExperienceItem {
  id: string;
  role: { en: string; ja: string };
  company: string;
  location: { en: string; ja: string };
  period: { en: string; ja: string };
  type: { en: string; ja: string };
  highlights: { en: string; ja: string }[];
  tech: string[];
  metricBadge?: { en: string; ja: string };
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: { en: string; ja: string };
  year: string;
  category: 'agents' | 'rag' | 'fullstack';
  featured: boolean;
  summary: { en: string; ja: string };
  details: { en: string; ja: string };
  architecture: { en: string[]; ja: string[] };
  tech: string[];
  github: string;
  demo?: string;
  diagramType: 'voice' | 'mcp' | 'agri' | 'pharma' | 'rag' | 'notes' | 'exam' | 'books';
}

export const RESUME_DOCS: ResumeDoc[] = [
  {
    id: 'en',
    href: '/Saranragav_JU_Resume.pdf',
    filename: 'Saranragav_JU_Resume.pdf',
    badge: { en: 'ENGLISH', ja: '英語' },
    title: { en: 'English Résumé', ja: '英文レジュメ (Résumé)' },
    subtitle: {
      en: 'Concise 1-page engineering résumé for global & remote roles',
      ja: 'グローバル・リモート採用向けの1ページ英文職務経歴書',
    },
    pages: { en: '1 page · PDF', ja: '全1ページ · PDF' },
  },
  {
    id: 'rirekisho',
    href: '/Saranragav_JU_Rirekisho.pdf',
    filename: 'Saranragav_JU_Rirekisho.pdf',
    badge: { en: '日本語 · 履歴書', ja: '履歴書' },
    title: { en: 'Rirekisho (履歴書)', ja: '履歴書 (Rirekisho)' },
    subtitle: {
      en: 'Japanese-standard personal profile, education & credentials CV',
      ja: '学歴・職歴・資格・自己PRをまとめた日本式履歴書',
    },
    pages: { en: '2 pages · PDF', ja: '全2ページ · PDF' },
  },
  {
    id: 'shokumu',
    href: '/Saranragav_JU_ShokumuKeirekisho.pdf',
    filename: 'Saranragav_JU_ShokumuKeirekisho.pdf',
    badge: { en: '日本語 · 職務経歴書', ja: '職務経歴書' },
    title: { en: 'Shokumu Keirekisho (職務経歴書)', ja: '職務経歴書 (Shokumu Keirekisho)' },
    subtitle: {
      en: 'Detailed Japanese work history, technical stack & project impact',
      ja: 'インターン実績・技術スキル・開発プロジェクトの詳細経歴書',
    },
    pages: { en: '2 pages · PDF', ja: '全2ページ · PDF' },
  },
];

export const PROFILE = {
  name: 'Saranragav J U',
  nameJa: 'サランラガヴ・ジェイ・ユー',
  monogram: 'SR',
  email: 'ragavsaran954@gmail.com',
  phone: '+91 81908 61022',
  phoneHref: 'tel:+918190861022',
  github: 'https://github.com/Saran-droid',
  githubDisplay: 'github.com/Saran-droid',
  linkedin: 'https://linkedin.com/in/saranragav-j-u',
  linkedinDisplay: 'linkedin.com/in/saranragav-j-u',
  location: { en: 'India (Erode, Tamil Nadu)', ja: 'インド（タミル・ナードゥ州）' },
  availability: {
    en: 'Available immediately · Remote worldwide & Japan',
    ja: '即日入社可 · リモート勤務／日本での勤務を希望',
  },
  headlineRole: {
    en: 'Early-Career Gen AI Engineer · LangGraph Agents, RAG, MCP',
    ja: '生成AIエンジニア · LangGraphエージェント / RAG / MCP',
  },
  heroTitleStart: {
    en: 'Engineering AI agents that',
    ja: '現場の業務を動かす',
  },
  heroTitleAccent: {
    en: 'deliver real outcomes.',
    ja: '生成AIエージェントを設計・実装。',
  },
  heroSummary: {
    en: 'B.Tech graduate in AI & Data Science (2026) with an 8-month Gen AI internship automating healthcare payer workflows. I build hierarchical LangGraph agents, RAG systems, MCP tool-calling servers, and Playwright pipelines with Python and FastAPI.',
    ja: '2026年AI・データサイエンス学科卒業。医療分野の生成AIエンジニアインターンとして約8か月間、LangGraphエージェント・RAG・MCPツール連携・Playwright自動化パイプラインを開発してきました。',
  },
};

export const METRICS = [
  {
    value: '~85%',
    label: { en: 'Runtime cut', ja: '処理時間削減' },
    detail: { en: '10+ hrs → 1.5 hrs / mo', ja: '10時間以上 → 1.5時間' },
  },
  {
    value: '~15',
    label: { en: 'Payers automated', ja: '対象医療企業' },
    detail: { en: 'Formulary PDF pipelines', ja: '月次データ収集の自動化' },
  },
  {
    value: '8.01',
    label: { en: 'B.Tech CGPA', ja: '大学 CGPA' },
    detail: { en: 'AI & Data Science ’26', ja: '2026年4月卒業' },
  },
  {
    value: 'N5 / N4',
    label: { en: 'Japanese (JLPT)', ja: '日本語力' },
    detail: { en: 'N5 passed · N4 taken Dec ’26', ja: 'N5合格 · N4受験済' },
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'capture',
    index: '01',
    label: { en: 'Browser Capture', ja: 'ネットワーク解析' },
    shortRole: { en: 'Playwright pipelines', ja: 'Playwright自動化' },
    title: {
      en: 'Automated Multi-Payer Acquisition',
      ja: '医療関連企業約15社からのデータ自動収集',
    },
    description: {
      en: 'Engineered resilient Playwright pipelines across ~15 healthcare payers to collect monthly formulary PDFs and metadata while capturing live browser network traffic for reliable API discovery.',
      ja: 'Playwrightを用いて医療関連企業約15社の医薬品フォーミュラリー関連PDFおよびメタデータの月次収集を自動化。ブラウザのネットワーク通信を解析し、安定した抽出基盤を構築しました。',
    },
    impact: {
      en: 'Cut monthly collection runtime from 10+ hours to 1.5 hours (~85% reduction).',
      ja: '月次のデータ収集・処理時間を10時間以上から1.5時間へ短縮（約85%削減）。',
    },
    tools: ['Playwright', 'Python', 'Network Capture', 'Git'],
    snippet: `state = {\n  "payers": 15,\n  "runtime_before": "10+ hrs",\n  "runtime_after": "1.5 hrs",\n  "mode": "monthly_automated"\n}`,
  },
  {
    id: 'orchestrate',
    index: '02',
    label: { en: 'Agent Graph', ja: '階層型エージェント' },
    shortRole: { en: 'LangGraph + MCP', ja: 'LangGraph / MCP' },
    title: {
      en: 'Hierarchical LangGraph Orchestration',
      ja: 'LangGraphによる階層型オーケストレーション',
    },
    description: {
      en: 'Designed multi-step agent graphs and MCP tool-calling servers that classify intent, route to specialized sub-agents, query databases, and preserve candidate or workflow state reliably.',
      ja: 'LangGraphの階層型エージェントとMCPツール連携を設計。意図分類・サブエージェントへのルーティング・DB検索・状態管理を一貫して制御します。',
    },
    impact: {
      en: 'Prepared deployment-ready code for a live product demo at Value Health Inc., handed off to the DevOps team.',
      ja: 'Value Health Inc. にて製品デモ向けのデプロイ可能なコードを実装し、DevOpsチームへ引き継ぎ。',
    },
    tools: ['LangGraph', 'LangChain', 'MCP', 'Python'],
    snippet: `graph.add_node("planner", route_intent)\ngraph.add_node("extractor", run_mcp_tool)\ngraph.add_edge("planner", "extractor")\ngraph.add_conditional_edges("verify", retry_or_end)`,
  },
  {
    id: 'self-correct',
    index: '03',
    label: { en: 'Self-Correction', ja: '自己修正ループ' },
    shortRole: { en: 'Groq & NVIDIA NIM', ja: 'Groq / NVIDIA NIM' },
    title: {
      en: 'LLM Script Generation & Repair Loop',
      ja: 'LLMによる抽出スクリプト生成と自己修正',
    },
    description: {
      en: 'Captured network traces feed fast inference models (Groq, NVIDIA NIM) to synthesize extraction scripts, execute validation checks, and iteratively self-correct on schema or DOM drift.',
      ja: '取得した通信ログを高速推論API（Groq・NVIDIA NIM）に入力し、抽出スクリプトの自動生成・検証・エラー時の自己修正サイクルを実装しました。',
    },
    impact: {
      en: 'Benchmarked against a 2-year healthcare formulary discovery bottleneck.',
      ja: '2年間課題となっていたフォーミュラリー発見業務に対し技術的実現性レポートを作成。',
    },
    tools: ['Groq', 'NVIDIA NIM', 'OpenAI API', 'Structured Output'],
    snippet: `def repair_loop(trace, error):\n    script = llm.generate(trace, prev_err=error)\n    ok, diff = validate_output(script)\n    return script if ok else repair_loop(trace, diff)`,
  },
  {
    id: 'retrieval',
    index: '04',
    label: { en: 'RAG & State', ja: 'RAG・データ基盤' },
    shortRole: { en: 'ChromaDB + Postgres', ja: 'ChromaDB / Postgres' },
    title: {
      en: 'Grounded RAG & Persistent Context',
      ja: 'マルチモーダルRAGと状態永続化',
    },
    description: {
      en: 'Built RAG and multimodal RAG prototypes indexing PDFs and structured tables in ChromaDB, paired with PostgreSQL for conversation context, audit logs, and automated HR/ops workflows.',
      ja: 'LangChainとChromaDBによるRAG・マルチモーダルRAGプロトタイプを開発。PostgreSQLで候補者情報や業務コンテキストを永続化しています。',
    },
    impact: {
      en: 'Enabled semantic retrieval across complex documents with structured traceability.',
      ja: '複雑な文書群に対する高精度な意味検索と構造化データの追跡性を両立。',
    },
    tools: ['ChromaDB', 'PostgreSQL', 'RAG', 'Pandas'],
    snippet: `docs = vectorstore.similarity_search(query, k=4)\ncontext = db.fetch_state(session_id)\nreturn synthesize_grounded_answer(docs, context)`,
  },
  {
    id: 'serve',
    index: '05',
    label: { en: 'API & Packaging', ja: 'API化・コンテナ化' },
    shortRole: { en: 'FastAPI + Docker', ja: 'FastAPI / Docker' },
    title: {
      en: 'Containerized Services & Voice Delivery',
      ja: 'FastAPIサービス化とDockerパッケージング',
    },
    description: {
      en: 'Exposed agent and RAG prototypes as clean FastAPI endpoints packaged with Docker and Docker Compose—extended with Twilio voice screening and automated SMS/email notifications.',
      ja: 'エージェントおよびRAGシステムをFastAPIでAPI化し、Docker / Docker Composeでコンテナ化。Twilio連携による音声通話や自動通知にも対応します。',
    },
    impact: {
      en: 'Reproducible Dockerized setups with clean API contracts.',
      ja: 'Dockerによる再現性の高い実行環境と明確なAPI設計を構築。',
    },
    tools: ['FastAPI', 'Docker', 'Docker Compose', 'Twilio'],
    snippet: `POST /v1/agents/run   -> 200 OK (stream)\nPOST /v1/rag/query    -> 200 OK (citations)\nPOST /v1/voice/screen -> 200 OK (Twilio TwiML)`,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'value-health',
    role: { en: 'Gen AI Engineer Intern', ja: '生成AIエンジニア（インターン）' },
    company: 'Value Health Inc.',
    location: { en: 'Coimbatore, India', ja: 'インド・コインバトール' },
    period: { en: 'Sep 2025 – Apr 2026', ja: '2025年9月 – 2026年4月' },
    type: { en: '8-month Internship · Healthcare Automation', ja: '約8か月 · ヘルスケア業務自動化' },
    metricBadge: { en: '~85% runtime reduction', ja: '処理時間を約85%削減' },
    highlights: [
      {
        en: 'Engineered Playwright pipelines across ~15 healthcare payers automating monthly formulary PDF and metadata collection; cut runtime from 10+ hours to 1.5 hours (~85% reduction).',
        ja: 'Playwrightを用いて医療関連企業約15社の医薬品フォーミュラリー関連PDF・メタデータの月次収集を自動化し、処理時間を10時間以上から1.5時間へ短縮（約85%削減）。',
      },
      {
        en: 'Built a hierarchical LangGraph agent that captures browser network traffic to generate and self-correct extraction scripts (Groq, NVIDIA NIM); handed off deployment-ready code to DevOps for a live product demo.',
        ja: 'ブラウザのネットワーク通信を解析し、データ抽出スクリプトを生成・自己修正する階層型LangGraphエージェントを開発（Groq、NVIDIA NIM）。製品デモ向けにデプロイ可能なコードをDevOpsチームへ引き継ぎ。',
      },
      {
        en: 'Benchmarked AI and browser-automation tools against a two-year healthcare formulary discovery bottleneck and delivered a technical feasibility report.',
        ja: '2年間課題となっていた医療フォーミュラリー情報の発見業務について、AIおよびブラウザ自動化ツールを比較・検証し、技術的実現可能性レポートを作成。',
      },
      {
        en: 'Developed RAG, multimodal RAG and voice-agent prototypes (LangChain, ChromaDB), served via FastAPI and packaged with Docker.',
        ja: 'RAG、マルチモーダルRAG、音声エージェントのプロトタイプを開発（LangChain、ChromaDB）。FastAPIでサービス化し、Dockerでパッケージング。',
      },
    ],
    tech: ['Python', 'LangGraph', 'LangChain', 'ChromaDB', 'FastAPI', 'Docker', 'Playwright', 'Groq', 'NVIDIA NIM', 'RAG', 'Git'],
  },
  {
    id: 'codtechit',
    role: { en: 'Data Scientist', ja: 'データサイエンティスト' },
    company: 'Codtechit Solutions',
    location: { en: 'Remote (Virtual)', ja: 'リモート' },
    period: { en: 'Jun 2024 – Jul 2024', ja: '2024年6月 – 2024年7月' },
    type: { en: 'Virtual Role · NLP & Computer Vision', ja: 'リモート勤務 · NLP・画像認識' },
    metricBadge: { en: '92% NLP accuracy', ja: '感情分析 精度92%' },
    highlights: [
      {
        en: 'Built an NLP web app for customer-review sentiment analysis (tokenisation, stemming, lemmatisation, stop-word removal), achieving 92% accuracy.',
        ja: '顧客レビューの感情分析を行うNLP Webアプリを開発（トークン化、ステミング、レンマ化、ストップワード除去）。精度92%を達成。',
      },
      {
        en: 'Fine-tuned a ResNet-9 model for automated plant-disease recognition.',
        ja: '植物の病害認識のためResNet-9モデルをファインチューニング。',
      },
    ],
    tech: ['Python', 'scikit-learn', 'NLP', 'PyTorch', 'OpenCV'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'voice-agent',
    title: 'Interview Voice Agent',
    subtitle: {
      en: 'AI Interview Screening Agent',
      ja: 'AI面接スクリーニング音声エージェント',
    },
    year: '2025',
    category: 'agents',
    featured: true,
    summary: {
      en: 'AI voice agent conducting initial phone screening with résumé-tailored questions (Twilio, Groq); HR workflow stores candidate context in PostgreSQL with automated SMS and email notifications.',
      ja: '履歴書に基づく質問で電話による一次スクリーニングを行うAI音声エージェント（Twilio、Groq）。候補者情報をPostgreSQLに保存し、SMS・メール通知を自動送信する人事ワークフローを構築。',
    },
    details: {
      en: 'Designed for end-to-end automated candidate screening: parses incoming résumés to generate dynamic, role-relevant interview questions, conducts low-latency phone conversations via Twilio and Groq, persists structured transcripts and candidate context in PostgreSQL, and triggers automated SMS/email follow-ups.',
      ja: '応募者の履歴書内容から質問を動的生成し、TwilioとGroqを用いて低遅延な電話面接を実施。通話コンテキストと評価情報をPostgreSQLへ保存し、SMS・メールによる自動通知まで一貫して自動化しました。',
    },
    architecture: {
      en: [
        'Résumé parser extracts skills & tailors screening prompts',
        'Twilio voice bridge streams audio turns to Groq LLM',
        'MCP / FastAPI backend persists candidate state in PostgreSQL',
        'Automated SMS & email summary notifications dispatched to HR',
      ],
      ja: [
        '履歴書解析により職種に合わせた質問プロンプトを生成',
        'Twilio通話ブリッジとGroq LLMによる低遅延な音声対話',
        'MCP / FastAPI経由で候補者状態をPostgreSQLに永続化',
        '面接後のSMS・メール通知を自動送信',
      ],
    },
    tech: ['Python', 'Twilio', 'Groq', 'PostgreSQL', 'FastAPI', 'MCP'],
    github: 'https://github.com/Saran-droid/Interview-voice-agent',
    diagramType: 'voice',
  },
  {
    id: 'nlp-to-db',
    title: 'NLP to DB',
    subtitle: {
      en: 'Natural Language Data Assistant',
      ja: '自然言語データアシスタント (MCP)',
    },
    year: '2025',
    category: 'agents',
    featured: true,
    summary: {
      en: 'Multi-server MCP agent with a Streamlit interface converting natural-language questions into SQL queries, CSV analysis and tabular outputs.',
      ja: '自然言語の質問をSQLクエリやCSV分析、表形式の出力に変換するマルチサーバーMCPエージェント（Streamlitインターフェース）。',
    },
    details: {
      en: 'Connects a LangGraph orchestrator to multiple MCP servers so non-technical users can ask analytical questions in plain English. The agent inspects schemas, generates SQL safely, runs CSV analyses with Pandas, and presents clean structured tabular results inside Streamlit.',
      ja: 'LangGraphオーケストレーターを複数のMCPサーバーと連携させ、専門知識がなくても自然言語でデータ分析を行えるシステム。スキーマ確認・SQL生成・CSV集計・表形式の可視化を自動化しました。',
    },
    architecture: {
      en: [
        'Streamlit chat UI captures natural-language analytics queries',
        'LangGraph routes between SQL MCP & CSV/Pandas MCP servers',
        'Groq LLM translates intent into validated SQL or Python operations',
        'Returns formatted tables and aggregated insights from PostgreSQL',
      ],
      ja: [
        'Streamlit UIで自然言語の分析クエリを受付',
        'LangGraphがSQL用・CSV/Pandas用のMCPサーバーへ振り分け',
        'Groq LLMが意図を検証済みSQLや分析処理に変換',
        'PostgreSQLの結果を表形式・集計結果として返却',
      ],
    },
    tech: ['Python', 'MCP', 'LangGraph', 'Groq', 'PostgreSQL', 'Streamlit', 'Pandas'],
    github: 'https://github.com/Saran-droid/NL_to_DB',
    diagramType: 'mcp',
  },
  {
    id: 'farmers-chatbot',
    title: "Farmer's AI Chatbot",
    subtitle: {
      en: 'Agricultural Advisory Agent',
      ja: '農家向けAIアドバイザリーチャットボット',
    },
    year: '2025',
    category: 'rag',
    featured: true,
    summary: {
      en: 'Chatbot providing market prices, pest control and fertilizer recommendations through intelligent query classification using Groq-hosted LLMs.',
      ja: 'Groqホスト型LLMによるクエリ分類を用いて、市場価格・病害虫対策・肥料に関する推奨情報を提供する農業アドバイザリーチャットボット。',
    },
    details: {
      en: 'Classifies farmer queries into domain intents (market pricing, pest diagnostics, fertilizer schedules) and routes each to tailored advisory prompts powered by fast Groq-hosted LLMs.',
      ja: '農家からの相談内容を市場価格・病害虫対策・施肥計画などの意図に自動分類し、Groqホスト型LLMで実践的なアドバイスを返すWebアプリ。',
    },
    architecture: {
      en: [
        'Query classifier detects intent (market, pest, fertilizer)',
        'Routes request to specialized advisory handler & dataset lookup',
        'Groq-hosted LLM generates concise, actionable guidance',
        'Flask backend serves fast browser-based chat responses',
      ],
      ja: [
        'クエリ分類器が質問意図（価格・病害虫・肥料）を判定',
        '各ドメイン向けデータ参照と専門プロンプトへルーティング',
        'Groqホスト型LLMが分かりやすい回答を生成',
        'Flaskバックエンドから高速にチャット応答を返却',
      ],
    },
    tech: ['Python', 'Groq', 'LangChain', 'Flask', 'Pandas'],
    github: 'https://github.com/Saran-droid/Farmer-s-Chatbot',
    diagramType: 'agri',
  },
  {
    id: 'pharmaassist',
    title: 'PharmaAssist-AI',
    subtitle: {
      en: 'Multi-Agent Pharmacy Support',
      ja: '薬局向けマルチエージェントサポート',
    },
    year: '2025',
    category: 'agents',
    featured: false,
    summary: {
      en: 'LangGraph orchestrator with intent classification, RAG-based FAQ retrieval, PostgreSQL tool-calling, and human escalation routing with a dual-view Streamlit dashboard. My role: database tool layer, PostgreSQL connection pooling, RAG/ChromaDB contribution.',
      ja: '意図分類・RAG FAQ検索・PostgreSQLツール呼び出し・有人エスカレーション制御を備えたLangGraph薬局サポートエージェント。担当範囲：データベースツール層、PostgreSQLコネクションプーリング、RAG/ChromaDBの実装。',
    },
    details: {
      en: 'Features both customer chat and supervisor operations views, allowing seamless handoff when queries require pharmacist approval or order verification. My role: database tool layer, PostgreSQL connection pooling, RAG/ChromaDB contribution.',
      ja: '顧客向けチャット画面と管理者向けオペレーション画面のデュアルビューを実装し、確認が必要な問い合わせを安全に人へ引き継ぎます。担当範囲：データベースツール層、PostgreSQLコネクションプーリング、RAG/ChromaDBの実装。',
    },
    architecture: {
      en: [
        'Intent router separates FAQ, order lookup, and escalation',
        'ChromaDB RAG grounds pharmacy policy answers',
        'PostgreSQL tool-calling checks live records',
        'Dual-view Streamlit UI supports supervisor handoff',
      ],
      ja: [
        'FAQ・注文照会・有人対応を自動分類',
        'ChromaDB RAGによる規定・FAQの根拠付き回答',
        'PostgreSQLツール呼び出しによるデータ照会',
        '管理者引き継ぎ用のデュアルビューUI',
      ],
    },
    tech: ['Python', 'LangGraph', 'LangChain', 'ChromaDB', 'PostgreSQL', 'Groq', 'FastAPI', 'Streamlit'],
    github: 'https://github.com/Saran-droid/pharmaassist-ai',
    diagramType: 'pharma',
  },
  {
    id: 'agentic-rag',
    title: 'Agentic RAG',
    subtitle: {
      en: 'ReAct Document Q&A System',
      ja: 'ReAct推論ベース文書Q&Aシステム',
    },
    year: '2025',
    category: 'rag',
    featured: false,
    summary: {
      en: 'PDF question-answering system combining ReAct reasoning, semantic search, and persistent ChromaDB vector storage via FastAPI and Streamlit.',
      ja: 'ReAct推論パターン・意味検索・永続化ChromaDBベクトルストアを組み合わせたPDF文書Q&Aチャットボット。',
    },
    details: {
      en: 'Supports uploaded PDF ingestion with persistent embeddings so agents can iteratively retrieve and reason across multi-page documents.',
      ja: 'アップロードしたPDFをチャンキング・埋め込み化し、複数ページにまたがる質問へ根拠付きで段階的に回答します。',
    },
    architecture: {
      en: [
        'PDF ingestion & chunking pipeline',
        'Persistent ChromaDB vector index',
        'ReAct agent loop for multi-step retrieval',
        'FastAPI backend with Streamlit chat frontend',
      ],
      ja: [
        'PDF取り込み・チャンキングパイプライン',
        'ChromaDBによる永続ベクトルインデックス',
        '複数ステップ検索を行うReAct推論ループ',
        'FastAPIバックエンド＋Streamlitフロント',
      ],
    },
    tech: ['Python', 'LangGraph', 'LangChain', 'ChromaDB', 'Groq', 'FastAPI', 'Streamlit'],
    github: 'https://github.com/Saran-droid/Agentic-rag',
    diagramType: 'rag',
  },
  {
    id: 'notes-qa',
    title: 'Notes QA Bot',
    subtitle: {
      en: 'Dockerized Academic PDF RAG',
      ja: 'Docker対応・学術PDF検索Q&Aボット',
    },
    year: '2025',
    category: 'rag',
    featured: false,
    summary: {
      en: 'Containerized RAG workflow for academic notes using Sentence Transformers embeddings, ChromaDB vector storage, and OpenRouter LLMs.',
      ja: 'Sentence TransformersとChromaDBを用いた学術ノート向けPDF RAGシステム。Dockerで簡単に起動可能。',
    },
    details: {
      en: 'Streamlined study assistant that turns dense lecture PDFs into searchable semantic chunks with cited answers.',
      ja: '講義資料PDFをベクトル化し、必要な箇所を高速に検索して分かりやすく要約・回答します。',
    },
    architecture: {
      en: [
        'Text chunking & Sentence Transformers embeddings',
        'ChromaDB local vector storage',
        'OpenRouter LLM synthesis',
        'Dockerized reproducible local setup',
      ],
      ja: [
        'テキスト分割と埋め込みベクトル生成',
        'ChromaDBローカルベクトル保存',
        'OpenRouter経由のLLM回答生成',
        'Dockerによる再現可能な実行環境',
      ],
    },
    tech: ['Python', 'ChromaDB', 'Sentence Transformers', 'Docker', 'OpenRouter'],
    github: 'https://github.com/Saran-droid/Notes-QA-Bot',
    diagramType: 'notes',
  },
  {
    id: 'question-paper-gen',
    title: 'Question Paper Generator',
    subtitle: {
      en: 'Full-Stack Academic AI Tool',
      ja: '生成AI試験問題作成ツール (FastAPI + Next.js)',
    },
    year: '2025',
    category: 'fullstack',
    featured: false,
    summary: {
      en: 'FastAPI + Next.js application generating exam papers via Groq LLM based on marks, topic, and Bloom’s taxonomy level with question-bank storage.',
      ja: '配点・トピック・ブルームの分類法に基づき、Groq LLMで試験問題を自動生成するFastAPI + Next.jsフルスタックアプリ。',
    },
    details: {
      en: 'Built for faculty workflows with structured question-bank management in SQLite and automated CIAT paper assembly.',
      ja: '問題バンク管理機能と定期試験ペーパーの自動生成機能を備え、作問業務の効率化を実現します。',
    },
    architecture: {
      en: [
        'Next.js TypeScript frontend for faculty configuration',
        'FastAPI REST API with SQLite question bank',
        'Groq LLM structured generation aligned to Bloom’s levels',
        'Automated CIAT exam paper export',
      ],
      ja: [
        'Next.js + TypeScriptによる管理UI',
        'FastAPI + SQLite問題バンクAPI',
        'Groq LLMによる分類レベル準拠の問題生成',
        '試験問題の自動編成出力',
      ],
    },
    tech: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'Groq', 'SQLite'],
    github: 'https://github.com/Saran-droid/Question-paper-generator-using-generative-AI',
    diagramType: 'exam',
  },
  {
    id: 'book-rec',
    title: 'Book Recommendation System',
    subtitle: {
      en: 'Semantic Vector Search Engine',
      ja: 'ベクトル意味検索・書籍レコメンド',
    },
    year: '2024',
    category: 'rag',
    featured: false,
    summary: {
      en: 'NLP recommendation engine using ChromaDB and HuggingFace embeddings to match reader queries semantically with emotion and genre filters.',
      ja: 'ChromaDBとHuggingFace埋め込みモデルにより、読者の要望や感情・ジャンル条件で書籍を意味検索するレコメンドシステム。',
    },
    details: {
      en: 'Interactive Gradio interface enabling natural-language book discovery beyond rigid keyword matching.',
      ja: 'キーワード一致を超え、読みたい雰囲気やテーマの自然言語入力から関連書籍を提案するGradioアプリです。',
    },
    architecture: {
      en: [
        'HuggingFace embeddings indexed in ChromaDB',
        'Emotion & genre metadata filtering',
        'LangChain semantic retrieval pipeline',
        'Gradio interactive web UI',
      ],
      ja: [
        'HuggingFace埋め込みのChromaDB登録',
        '感情・ジャンルメタデータでの絞り込み',
        'LangChainによる意味検索パイプライン',
        'GradioインタラクティブUI',
      ],
    },
    tech: ['Python', 'ChromaDB', 'LangChain', 'HuggingFace', 'Gradio'],
    github: 'https://github.com/Saran-droid/Book-recommendation-system',
    diagramType: 'books',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'ai',
    index: '01',
    title: { en: 'AI / LLM', ja: 'AI・LLM' },
    skills: ['LangGraph', 'LangChain', 'RAG', 'MCP', 'ChromaDB', 'Groq', 'OpenAI API', 'NVIDIA NIM'],
  },
  {
    id: 'backend',
    index: '02',
    title: { en: 'Backend & Tools', ja: 'バックエンド・ツール' },
    skills: ['FastAPI', 'PostgreSQL', 'Docker', 'Docker Compose', 'Playwright', 'Twilio', 'Git'],
  },
  {
    id: 'data',
    index: '03',
    title: { en: 'Data & ML', ja: 'データ・機械学習' },
    skills: ['Pandas', 'NumPy', 'scikit-learn', 'PyTorch', 'NLP', 'Model Fine-tuning'],
  },
  {
    id: 'languages',
    index: '04',
    title: { en: 'Languages', ja: 'プログラミング言語' },
    skills: ['Python', 'SQL'],
  },
];

export const EDUCATION = {
  school: 'KPR Institute of Engineering and Technology',
  degree: {
    en: 'B.Tech in Artificial Intelligence & Data Science',
    ja: 'AI・データサイエンス学科（B.Tech）',
  },
  period: {
    en: 'Nov 2022 – Apr 2026',
    ja: '2022年11月入学 – 2026年4月卒業',
  },
  cgpa: '8.01',
};

export const CERTIFICATIONS = [
  {
    title: 'Statistics & Reliability Analysis',
    issuer: 'NPTEL',
    tag: { en: 'Statistics', ja: '統計・信頼性' },
  },
  {
    title: 'Exploratory Data Analysis for ML',
    issuer: 'IBM · Coursera',
    tag: { en: 'Data Science', ja: 'データ分析' },
  },
  {
    title: 'Neural Networks & Deep Learning',
    issuer: 'DeepLearning.AI · Coursera',
    tag: { en: 'Deep Learning', ja: '深層学習' },
  },
  {
    title: 'Improving Deep Neural Networks',
    issuer: 'DeepLearning.AI · Coursera',
    tag: { en: 'Deep Learning', ja: '深層学習' },
  },
];

export const SPOKEN_LANGUAGES = [
  {
    name: { en: 'English', ja: '英語' },
    level: { en: 'Fluent · Business-ready', ja: '流暢（業務対応可能）' },
    percent: 95,
  },
  {
    name: { en: 'Tamil', ja: 'タミル語' },
    level: { en: 'Native', ja: '母語' },
    percent: 100,
  },
  {
    name: { en: 'Japanese', ja: '日本語' },
    level: {
      en: 'JLPT N5 certified · N4 exam taken (Dec 2026)',
      ja: 'JLPT N5 合格 · N4 受験済（結果待ち）',
    },
    percent: 45,
  },
];

export const JAPANESE_MILESTONES = [
  {
    level: 'JLPT N5',
    date: { en: 'Jul 2026', ja: '2026年7月' },
    status: 'done' as const,
    label: { en: 'Certified', ja: '合格' },
  },
  {
    level: 'JLPT N4',
    date: { en: 'Dec 2026', ja: '2026年12月' },
    status: 'current' as const,
    label: { en: 'Exam taken · awaiting results', ja: '受験済・結果待ち' },
  },
  {
    level: 'NAT 3Q',
    date: { en: 'Next', ja: '次目標' },
    status: 'next' as const,
    label: { en: 'Actively studying', ja: '学習中' },
  },
];

export const UI = {
  nav: {
    work: { en: 'Work', ja: '実績' },
    architecture: { en: 'Pipeline', ja: '設計' },
    projects: { en: 'Projects', ja: '開発' },
    skills: { en: 'Stack', ja: '技術' },
    resume: { en: 'Résumé', ja: '履歴書' },
    contact: { en: 'Contact', ja: '連絡' },
  },
  hero: {
    ctaPrimary: { en: 'Explore Projects', ja: 'プロジェクトを見る' },
    ctaSecondary: { en: 'Download Résumé', ja: '履歴書・レジュメ' },
    profileLabel: { en: 'System Snapshot', ja: 'プロフィール概要' },
    focusLabel: { en: 'Core Focus', ja: '専門領域' },
    focusValue: {
      en: 'LangGraph Agents · RAG · MCP · FastAPI',
      ja: 'LangGraph · RAG · MCP · FastAPI',
    },
    targetLabel: { en: 'Open To', ja: '希望勤務形態' },
    targetValue: {
      en: 'Remote Global · Japan Relocation',
      ja: 'リモート（海外可）・日本勤務',
    },
  },
  pipeline: {
    eyebrow: { en: '01 / Architecture', ja: '01 / エージェント設計' },
    title: {
      en: 'How I build agentic automation',
      ja: '自律型AIワークフローの構築プロセス',
    },
    subtitle: {
      en: 'An interactive walkthrough of the engineering patterns used across my Value Health internship and open-source MCP builds.',
      ja: 'Value Health Inc. のインターン実績およびMCP開発で実践した設計パターンをステップごとに紹介します。',
    },
    impactLabel: { en: 'Measured Outcome', ja: '成果・実績' },
  },
  experience: {
    eyebrow: { en: '02 / Experience', ja: '02 / 職務経歴' },
    title: { en: 'Experience', ja: '職務経歴' },
    subtitle: {
      en: 'Hands-on engineering across healthcare automation, browser agents, and applied NLP.',
      ja: 'ヘルスケア分野の業務自動化、ブラウザエージェント、NLP・画像認識の実務経験。',
    },
  },
  projects: {
    eyebrow: { en: '03 / Selected Work', ja: '03 / 開発プロジェクト' },
    title: { en: 'Projects', ja: 'プロジェクト' },
    subtitle: {
      en: 'Core résumé builds upfront, with additional RAG and full-stack experiments filterable below.',
      ja: '職務経歴書に掲載している主要3プロジェクトを中心に、RAG・フルスタック開発を絞り込んで閲覧できます。',
    },
    filters: {
      featured: { en: 'Featured (3)', ja: '主要実績 (3)' },
      agents: { en: 'Agents & MCP', ja: 'エージェント・MCP' },
      rag: { en: 'RAG & NLP', ja: 'RAG・NLP' },
      all: { en: 'All (8)', ja: 'すべて (8)' },
    },
    resumePick: { en: 'Résumé Pick', ja: '経歴書掲載' },
    viewDetails: { en: 'Architecture', ja: '構成を見る' },
    code: { en: 'GitHub', ja: 'GitHub' },
    demo: { en: 'Live Demo', ja: 'ライブデモ' },
    archHeading: { en: 'System Architecture', ja: 'システム構成' },
  },
  skills: {
    eyebrow: { en: '04 / Technical Stack', ja: '04 / 技術スタック' },
    title: { en: 'Skills & Tooling', ja: '技術スキル' },
    subtitle: {
      en: 'Focused on Python-first LLM orchestration, retrieval pipelines, and containerized APIs.',
      ja: 'Pythonを中心に、LLMオーケストレーション・RAG検索基盤・コンテナ化APIの実装を得意としています。',
    },
  },
  credentials: {
    eyebrow: { en: '05 / Background', ja: '05 / 学歴・語学・資格' },
    title: { en: 'Education & Languages', ja: '学歴・語学・資格' },
    educationLabel: { en: 'Education', ja: '学歴' },
    certsLabel: { en: 'Certifications', ja: '修了・資格' },
    languagesLabel: { en: 'Languages & Japan Track', ja: '語学・日本就業への取り組み' },
    japanNote: {
      en: 'Actively studying Japanese with the goal of working in Japan — combining Gen AI engineering with steady language progression.',
      ja: '日本で働くことを目標に日本語学習を継続しており、生成AIの技術力と日本語力の両方を高めながらチームに貢献したいと考えています。',
    },
  },
  contact: {
    eyebrow: { en: '06 / Résumé Pack & Contact', ja: '06 / 応募書類・お問い合わせ' },
    title: {
      en: 'Let’s build something useful.',
      ja: 'お気軽にご連絡ください。',
    },
    subtitle: {
      en: 'Available immediately for remote Gen AI / AI Engineer roles worldwide and Japan-based opportunities. Grab the right document format below or reach out directly.',
      ja: '生成AIエンジニア／AIエンジニアとして即日入社可能です。リモート勤務・日本での勤務いずれも対応いたします。目的に合った応募書類をダウンロードいただけます。',
    },
    download: { en: 'Download', ja: 'ダウンロード' },
    preview: { en: 'Open PDF', ja: 'PDFを開く' },
    copied: { en: 'Copied!', ja: 'コピー済' },
    copy: { en: 'Copy', ja: 'コピー' },
    emailCta: { en: 'Email Saranragav', ja: 'メールを送る' },
  },
};
