import React from 'react';
import PropTypes from 'prop-types';

const SkillCategory = ({ title, skills }) => (
  <div className="border border-[#ABB2BF] p-4 hover:border-[#C778DD] transition-colors">
    <h3 className="text-lg font-bold mb-2 text-[#C778DD]">{title}</h3>
    <div className="text-[#ABB2BF]">
      {skills.join(', ')}
    </div>
  </div>
);

SkillCategory.propTypes = {
  title: PropTypes.string.isRequired,
  skills: PropTypes.arrayOf(PropTypes.string).isRequired,
};

const Education = ({ degree, university, duration, description }) => (
  <div className="relative pl-6 pb-8 last:pb-0">
    <div className="absolute left-0 top-2 w-2 h-2 bg-[#C778DD] rounded-full"></div>
    <div className="border-l-2 border-[#ABB2BF] pl-8 ml-[2px] pb-2">
      <div className="border border-[#ABB2BF] p-4 hover:border-[#C778DD] transition-colors">
        <h3 className="text-lg font-bold text-white">{degree}</h3>
        <p className="text-[#C778DD]">{university}</p>
        <p className="text-[#ABB2BF] text-sm mb-2">{duration}</p>
        <p className="text-[#ABB2BF]">{description}</p>
      </div>
    </div>
  </div>
);

Education.propTypes = {
  degree: PropTypes.string.isRequired,
  university: PropTypes.string.isRequired,
  duration: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

const About = () => {
  const education = [
    {
      degree: "Master of Science in Data Science | GPA : 4.00",
      university: "University of New Haven",
      duration: "Jan 2025 - Dec 2026",
      description: "Machine Learning, Deep Learning, Natural Language Processing, AI in Healthcare, Statistical Inference"
    },
    {
      degree: "Bachelor of Technology in Computer Engineering | GPA : 3.3",
      university: "R.K University, Gujarat, India",
      duration: "Aug 2020 - Mar 2024",
      description: "Applied Mathematics, Discrete Mathematics, Algorithms, Database Systems, Machine Learning, Natural Language Processing, Cloud Computing, Distributed Computing"
    }
  ];

  const technicalSkills = {
    "🧠 Mathematics & Core Concepts": [
      "Statistics",
      "Linear Algebra",
      "Probability",
      "Optimization",
      "Hypothesis Testing (Bootstrap, Permutation)"
    ],
    "🧑‍💻 Programming & Databases": [
      "Python",
      "SQL",
      "PostgreSQL",
      "MySQL"
    ],
    "🤖 Machine Learning & Deep Learning": [
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Fine-tuning (PEFT / QLoRA)",
      "4-bit Quantization",
      "Model Evaluation & Benchmarking"
    ],
    "🗣️ NLP & LLM Engineering": [
      "RAG (Retrieval-Augmented Generation)",
      "LLM Evaluation",
      "LangChain",
      "Hugging Face Transformers",
      "FAISS",
      "Sentence-Transformers",
      "PubMedBERT",
      "LLMs (Llama-3, Mistral, Phi-3)",
      "Prompt Engineering"
    ],
    "👁️ Computer Vision": [
      "Vision-Language Models (LLaVA-Med, BLIP-2, Qwen2.5-VL, GIT, CLIP4Clip)",
      "Medical Imaging (BioViL-T)",
      "YOLOv7",
      "OpenCV",
      "Albumentations",
      "Optuna (hyperparameter search)"
    ],
    "📊 Data Visualization & BI": [
      "Power BI",
      "Amazon QuickSight",
      "Matplotlib",
      "Seaborn",
      "Plotly"
    ],
    "🌐 Web & API Development": [
      "Django",
      "Django REST Framework",
      "React.js",
      "REST APIs",
      "JWT"
    ],
    "☁️ Cloud & Data Engineering": [
      "AWS (EC2, Lambda, S3, Glue, Athena)",
      "Azure (Data Factory, Databricks, Delta Lake)",
      "PySpark",
      "Apache Airflow",
      "ETL Pipelines",
      "Git & GitHub"
    ]
  };

  return (
    <section id="about" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">
          <span className="text-[#C778DD]">#</span>about-me
        </h2>

        {/* Professional Summary */}
        <div className="mb-12">
          <h3 className="text-xl font-bold mb-4">Professional Summary</h3>
          <div className="text-[#ABB2BF] space-y-4">
            <p className="relative pl-6">
              <span className="absolute left-0 top-2 w-2 h-2 bg-[#C778DD] rounded-full"></span>
              I&apos;m Jatin Nabhoya, an <span className="text-[#C778DD] font-semibold">AI and Machine Learning Engineer</span> who builds AI systems for medical data and tests where they fail.
            </p>
            <p className="relative pl-6">
              <span className="absolute left-0 top-2 w-2 h-2 bg-[#C778DD] rounded-full"></span>
              I hold an MS in Data Science from the <span className="text-[#C778DD] font-semibold">University of New Haven (GPA 4.00)</span> and spent a year and a half as a <span className="text-[#C778DD] font-semibold">Data Scientist at Weneura FutureTech</span>, where I put models into production on AWS and automated data pipelines.
            </p>
            <p className="relative pl-6">
              <span className="absolute left-0 top-2 w-2 h-2 bg-[#C778DD] rounded-full"></span>
              My work covers four areas:
            </p>
            <ul className="pl-6 space-y-3">
              <li className="relative pl-6">
                <span className="absolute left-0 top-2 w-2 h-2 bg-[#C778DD] rounded-full"></span>
                <span className="text-[#C778DD] font-semibold">LLMs and RAG</span> — our team audited 330 answers from Llama-3, Mistral and Phi-3 to clinical questions. The main failure was refusing to answer, not making things up.
              </li>
              <li className="relative pl-6">
                <span className="absolute left-0 top-2 w-2 h-2 bg-[#C778DD] rounded-full"></span>
                <span className="text-[#C778DD] font-semibold">Medical and vision-language AI</span> — we built a retrieval system that made AI-written chest X-ray reports more accurate, and fine-tuned four models to caption videos.
              </li>
              <li className="relative pl-6">
                <span className="absolute left-0 top-2 w-2 h-2 bg-[#C778DD] rounded-full"></span>
                <span className="text-[#C778DD] font-semibold">Data Engineering</span> — I built data pipelines on AWS (S3, Glue, Athena, Airflow) and Azure (Data Factory, Databricks, Delta Lake).
              </li>
              <li className="relative pl-6">
                <span className="absolute left-0 top-2 w-2 h-2 bg-[#C778DD] rounded-full"></span>
                <span className="text-[#C778DD] font-semibold">Full-Stack Development</span> — I built web applications with Django and React, including a scholarship verification system that made our team a <span className="text-[#C778DD] font-semibold">Smart India Hackathon 2022 national finalist</span>.
              </li>
            </ul>
            <p className="relative pl-6">
              <span className="absolute left-0 top-2 w-2 h-2 bg-[#C778DD] rounded-full"></span>
              I&apos;m looking for full-time <span className="text-[#C778DD] font-semibold">AI Engineer, Machine Learning Engineer and Data Scientist</span> roles.
            </p>
          </div>
        </div>

        {/* Education */}
        <div className="mb-12">
          <h3 className="text-xl font-bold mb-4">Education</h3>
          <div className="relative">
            {education.map((edu, index) => (
              <Education key={index} {...edu} />
            ))}
          </div>
        </div>

        {/* Technical Skills */}
        <div>
          <h3 className="text-xl font-bold mb-4">Technical Skills</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(technicalSkills).map(([category, skills]) => (
              <SkillCategory key={category} title={category} skills={skills} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 
