import React, { useState } from 'react';
import PropTypes from 'prop-types';

const ProjectCard = ({ title, description, tech, duration, image, sourceCode, liveDemo, paper, report }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative group">
      <div className="bg-[#282C33] transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_0_35px_rgba(199,120,221,0.4)]">
        {/* Thumbnail Image */}
        <div className="aspect-video overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <span className="text-[#C778DD]">{duration}</span>
          </div>
          
          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tech.map((item, index) => (
              <span key={index} className="text-sm text-[#C778DD]">#{item}</span>
            ))}
          </div>

          {/* Description with Bullet Points */}
          <div className="text-[#ABB2BF] space-y-2 mb-6">
            {(isExpanded ? description : description.slice(0, 2)).map((point, index) => (
              <div key={index} className="flex items-start gap-2">
                <span className="text-[#C778DD] mt-1.5">•</span>
                <p>{point}</p>
              </div>
            ))}
            {description.length > 2 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-[#C778DD] hover:underline mt-2 block"
              >
                {isExpanded ? 'Show less' : `Show ${description.length - 2} more points`}
              </button>
            )}
          </div>

          {/* Project Links */}
          <div className="flex flex-wrap gap-4">
            {liveDemo && (
              <a
                href={liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#C778DD] px-4 py-2 hover:bg-[#C778DD] hover:text-white transition-colors"
              >
                Live Demo <span className="ml-1">{'<~>'}</span>
              </a>
            )}
            {sourceCode && (
              <a
                href={sourceCode}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#C778DD] px-4 py-2 hover:bg-[#C778DD] hover:text-white transition-colors"
              >
                Source Code <span className="ml-1">{'</>'}</span>
              </a>
            )}
            {paper && (
              <a
                href={paper}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#C778DD] px-4 py-2 hover:bg-[#C778DD] hover:text-white transition-colors"
              >
                Read Paper <span className="ml-1">{'[pdf]'}</span>
              </a>
            )}
            {report && (
              <a
                href={report}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#C778DD] px-4 py-2 hover:bg-[#C778DD] hover:text-white transition-colors"
              >
                Read Report <span className="ml-1">{'[pdf]'}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

ProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.arrayOf(PropTypes.node).isRequired,
  tech: PropTypes.arrayOf(PropTypes.string).isRequired,
  duration: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  sourceCode: PropTypes.string,
  liveDemo: PropTypes.string,
  paper: PropTypes.string,
  report: PropTypes.string
};

const Projects = () => {
  const projects = [
    {
      title: "Radiology Report RAG — Helping AI write more accurate chest X-ray reports",
      duration: "dec-2026",
      tech: [
        "Python",
        "PyTorch",
        "LLaVA-Med",
        "BioViL-T",
        "FAISS",
        "RAG",
        "Hugging Face",
        "4-bit Quantization",
        "RadGraph"
      ],
      description: [
        "Built with a team. We tested whether a medical vision-language model writes more accurate chest X-ray reports when it first reads reports from similar past X-rays.",
        "Result: on 640 test X-rays, retrieval raised RadGraph F1 (a clinical accuracy score) from 0.164 to 0.273. Our final system reached 0.287 without any extra training.",
        "Built the pipeline on 3,199 studies from the public IU X-Ray dataset: BioViL-T and FAISS find similar X-rays, then LLaVA-Med 7B writes the findings.",
        "Added a final step that picks the draft that agrees most with the others, then shortens it.",
        "Also tested visual contrastive decoding, which made no measurable difference.",
        "Research prototype, not for clinical use."
      ],
      image: "/images/radiology-report-rag-cover.svg",
      sourceCode: "https://github.com/Jatin-nabhoya/Radiology_Report_RAG"
    },
    {
      title: "Video Caption Generation — Fine-tuning vision-language models to describe videos",
      duration: "nov-2026",
      tech: [
        "Python",
        "PyTorch",
        "Hugging Face Transformers",
        "PEFT/QLoRA",
        "FAISS",
        "CLIP4Clip",
        "GIT",
        "BLIP-2",
        "Qwen2.5-VL"
      ],
      description: [
        "Built with a team as our capstone, with a research paper. We fine-tuned and compared four vision-language models (CLIP4Clip, GIT, BLIP-2, Qwen2.5-VL) on the MSVD dataset, using one 16 GB GPU.",
        "Result: fine-tuning raised BLIP-2, the best model, from 49.1 to 178.3 CIDEr (a caption quality score).",
        "Adding retrieved captions improved Qwen2.5-VL by 13.8 CIDEr before fine-tuning and 5.9 after. Both gains were statistically significant.",
        "Designed SG-RQF, a new retrieval method for BLIP-2, and tested it on MSVD, MSR-VTT, and VATEX. It did not beat fine-tuned BLIP-2, which showed that retrieval helps weaker models more."
      ],
      image: "/images/video-captioning-cover.svg",
      sourceCode: "https://github.com/Jatin-nabhoya/Video_Caption_Generation",
      paper: "https://github.com/Jatin-nabhoya/Video_Caption_Generation/blob/main/docs/Improving_Video_Captioning_with_Vision-Language_Models.pdf"
    },
    {
      title: "Clinical RAG Hallucination Audit — Comparing how three open-source LLMs fail on clinical questions",
      duration: "apr-2026 – may-2026",
      tech: [
        "Python",
        "RAG",
        "LangChain",
        "Hugging Face Transformers",
        "FAISS",
        "PubMedBERT",
        "Sentence-Transformers",
        "4-bit Quantization",
        "Llama-3",
        "Mistral",
        "Phi-3"
      ],
      description: [
        "Built with a team, with a research paper. We tested how Llama-3-8B, Mistral-7B, and Phi-3-mini fail when they answer 110 clinical questions from retrieved documents.",
        "Result: the main failure was over-refusal (35–55% of answers), not made-up answers (1.8% or less). Mistral-7B was the most reliable, with 52.7% of answers correct.",
        "Built the RAG pipeline over 110 open-access documents from PubMed Central, CDC, WHO, and MedlinePlus: 2,753 chunks, PubMedBERT embeddings, and FAISS search.",
        "Labeled all 330 answers with a seven-category taxonomy and measured ROUGE-L and context overlap with bootstrap 95% confidence intervals.",
        "Phi-3-mini relied least on the retrieved documents (context overlap 0.199, against 0.483 and 0.567 for the other two).",
        "Limitation: the models were not tested without retrieval, so the study does not show whether RAG reduces hallucination."
      ],
      image: "/images/clinical-rag-cover.svg",
      sourceCode: "https://github.com/Jatin-nabhoya/clinical-rag-audit",
      paper: "https://github.com/Jatin-nabhoya/clinical-rag-audit/blob/main/docs/clinical_rag_paper.pdf"
    },
    {
      title: "Keshav Cup — Volleyball tournament management platform",
      duration: "oct-2026",
      tech: [
        "Python",
        "Django REST Framework",
        "PostgreSQL",
        "Celery",
        "Redis",
        "React",
        "TypeScript",
        "SSE"
      ],
      description: [
        "Tournament software used by 500+ players, volunteers, and organizers. It handles scheduling, seeded double-elimination brackets, live scores, and referee assignment.",
        "I built a 14-rule engine that assigns referees fairly across courts, rest gaps, and workload. An audit on real tournament data showed most referee slots were left unfilled, so I fixed the method and checked it on 6-, 7-, and 8-court setups.",
        "Live displays stay in sync through server-sent events and a server-controlled clock.",
        "Scores go through a two-step check before they become final, with Celery workers handling background tasks.",
        "A 0–100 reliability score with Green, Amber, and Red tiers helps organizers choose who to assign."
      ],
      image: "/images/keshav-cup.webp",
      liveDemo: "https://tournament-management-system-beta.vercel.app/"
    },
    {
      title: "Gym Equipment Detection — Fine-tuning YOLOv7 on a custom dataset",
      duration: "may-2026",
      tech: [
        "Python",
        "PyTorch",
        "YOLOv7",
        "Object Detection",
        "Transfer Learning",
        "Optuna",
        "Albumentations",
        "OpenCV"
      ],
      description: [
        "Built with a team. We collected and labeled 203 images of five types of gym equipment, then fine-tuned YOLOv7 to detect them.",
        "Result: accuracy (mAP@0.5) rose from 0.0005 with the original model to about 0.45 on a small 21-image test set.",
        "Trained in two stages: first the detection head, then the whole network, with early stopping.",
        "Ran a 30-trial Optuna search for the best training settings and wrote a custom PyTorch training loop."
      ],
      image: "/images/yolov7-gym-cover.svg",
      sourceCode: "https://github.com/Jatin-nabhoya/YOLOv7_Gym_Equipment_Detection",
      report: "https://github.com/Jatin-nabhoya/YOLOv7_Gym_Equipment_Detection/blob/main/docs/report.pdf"
    },
    {
      title: "RidePulse — AWS data pipeline for New York taxi data",
      duration: "sep-2025",
      tech: [
        "AWS S3",
        "AWS EC2",
        "Mage.ai",
        "Apache Airflow",
        "AWS Glue",
        "AWS Athena",
        "Amazon QuickSight",
        "Power BI",
        "Parquet"
      ],
      description: [
        "Built an AWS pipeline that turns raw New York taxi trip files into clean tables ready for analysis, using a three-layer design (raw, silver, gold).",
        "Glue checks the data structure and converts CSV files to Parquet, which is smaller and faster to query. Athena builds the final tables.",
        "Automated the steps with Mage.ai on EC2, Airflow, and Glue jobs, including scheduled runs and failure alerts.",
        "Built Power BI and QuickSight dashboards for revenue, trip distance, and passenger demand."
      ],
      image: "/images/ridepulse.jpeg"
    },
    {
      title: "Healthcare Data Pipeline — Azure pipeline for hospital billing data",
      duration: "apr-2025",
      tech: [
        "Azure Data Lake Storage Gen2",
        "Azure Databricks (PySpark)",
        "Delta Lake",
        "Azure SQL Database",
        "Azure Data Factory"
      ],
      description: [
        "Built an Azure pipeline for healthcare revenue cycle data, which covers patients, providers, and billing transactions.",
        "Data Factory loads the data, Databricks (PySpark) cleans it, and Delta Lake stores it in bronze, silver, and gold layers.",
        "Used Azure Synapse for analytics, Power BI for reports, and Azure Monitor for logging."
      ],
      image: "/images/healthcare-pipeline.webp"
    },
    {
      title: "Netflix Content Dashboard — Genres, ratings, and yearly releases",
      duration: "mar-2023",
      tech: [
        "Power BI",
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn"
      ],
      description: [
        "Built an interactive Power BI dashboard on a public Netflix dataset from Kaggle.",
        "It shows the split between movies and TV shows, top countries, age ratings, and how much content was added each year."
      ],
      image: "/images/netflix.webp",
      sourceCode: "https://github.com/Jatin-nabhoya/Netflix-Movie-TV-Show-data-Visualaztion"
    },
    {
      title: "Scholarship Document Verification — National finalist, Smart India Hackathon 2022",
      duration: "apr-2022",
      tech: [
        "React.js",
        "Django REST Framework",
        "MySQL",
        "Tesseract OCR",
        "AWS S3",
        "AWS Translate",
        "DigiLocker API",
        "JWT"
      ],
      description: [
        "National finalist project, built with my Smart India Hackathon team. Students apply for scholarships online and their documents are verified automatically.",
        "Students connect their DigiLocker account, and the system reads each document with OCR and checks it against the application.",
        "AWS Translate turns Gujarati documents into English, and files are stored in AWS S3.",
        "Students get email updates on their scholarship status. If a document can't be verified automatically, they can ask for a manual check."
      ],
      image: "/images/sih.webp",
      sourceCode: "https://github.com/Jatin-nabhoya/VerifyScholar"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">
          <span className="text-[#C778DD]">#</span>projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects; 
