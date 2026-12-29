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
      title: "Video Captioning with Vision-Language Models — Retrieval-Augmented Q-Former (SG-RQF)",
      duration: "nov-2026",
      tech: [
        "Python",
        "PyTorch",
        "Hugging Face Transformers",
        "PEFT/QLoRA",
        "CLIP4Clip",
        "GIT",
        "BLIP-2",
        "Qwen2.5-VL"
      ],
      description: [
        "Built with a team. We fine-tuned and benchmarked 4 vision-language models (CLIP4Clip, GIT, BLIP-2, Qwen2.5-VL) for video captioning on the MSVD dataset.",
        "Used QLoRA 4-bit fine-tuning to train the 3B-parameter Qwen2.5-VL on a single 16 GB T4 GPU under tight compute limits.",
        "Designed SG-RQF, a retrieval-augmented Q-Former, and tested it on MSVD, MSR-VTT, and VATEX. It did not beat fine-tuned BLIP-2, the strongest model at 178.3 CIDEr.",
        "Checked every improvement with paired bootstrap and permutation tests. Retrieval gave Qwen2.5-VL a significant gain: +13.8 CIDEr before fine-tuning and +5.9 after."
      ],
      image: "/images/video-captioning-cover.svg",
      sourceCode: "https://github.com/Jatin-nabhoya/Video_Caption_Generation",
      paper: "https://github.com/Jatin-nabhoya/Video_Caption_Generation/blob/main/docs/Improving_Video_Captioning_with_Vision-Language_Models.pdf"
    },
    {
      title: "Keshav Cup: Tournament Management Platform — Constraint-optimized scheduling and real-time analytics",
      duration: "oct-2026",
      tech: [
        "Python",
        "Django REST Framework",
        "PostgreSQL",
        "Celery",
        "Redis",
        "React",
        "TypeScript",
        "SSE",
        "Anthropic API"
      ],
      description: [
        "Keshav Cup automates the whole tournament lifecycle, from round-robin scheduling to seeded double-elimination brackets.",
        "The core problem is combinatorial: hundreds of matches across limited courts, under hard constraints on court affinity, team rest gaps, and referee workload fairness. I built a 14-rule constraint engine for referee allocation. When I audited it on real tournament data, the greedy allocator was leaving most referee slots unfilled. I fixed it with fair-share capacity caps, eligibility-weighted prioritization, and a rebalancing pass, then validated the fix across 6-, 7-, and 8-court scenarios.",
        "A separate analytics pipeline turns match-level behavior into a 0–100 reliability score with Green/Amber/Red tiers, which feeds reliability-weighted assignment.",
        "For the system design, I used SSE streaming with a server-authoritative clock to keep displays in sync, a maker-checker state machine with Celery workers to validate scores, and feature flags to roll out experimental rules safely.",
        <strong key="key-highlights" className="text-white">Key highlights:</strong>,
        "Optimization: resolved allocation starvation in a greedy constraint solver.",
        "Analytics: built a reliability scoring model with tiered classification and ranking dashboards.",
        "Ranking: multi-key seeding with a head-to-head tiebreaker and normalization for uneven group sizes.",
        "Systems: real-time streaming, race-condition-safe sync, and async task queues.",
        "Applied AI: an LLM-driven development and documentation pipeline."
      ],
      image: "/images/keshav-cup.webp",
      liveDemo: "https://tournament-management-system-beta.vercel.app/"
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
        "4-bit Quantization (BitsAndBytes)",
        "ROUGE-L",
        "Llama-3",
        "Mistral",
        "Phi-3"
      ],
      description: [
        "Team research project with a paper: 'Auditing Hallucination in Clinical Retrieval-Augmented Generation (RAG): A Comparative Study of Three Open-Source LLMs'.",
        "Goal: find out how open-source language models fail when they answer clinical questions from retrieved documents.",
        "Built a RAG pipeline over 110 open-access documents from PubMed Central, CDC, WHO, and MedlinePlus: 2,753 chunks, PubMedBERT embeddings, and FAISS search.",
        "Ran Llama-3-8B, Mistral-7B, and Phi-3-mini on 110 purpose-built questions in four tiers (answerable, partial, ambiguous, unanswerable), with the same prompt and 4-bit quantization.",
        "Labeled all 330 responses with a seven-category taxonomy and measured ROUGE-L and context overlap with bootstrap 95% confidence intervals.",
        "Over-refusal was the main failure (35–55% of responses). Fabrication was 1.8% or less.",
        "Mistral-7B was the most reliable, with 52.7% of responses correct. It refused 27 of 29 unanswerable questions and answered 22 of 30 answerable ones.",
        "Phi-3-mini relied least on the retrieved documents (context overlap 0.199, against 0.483 and 0.567 for the other two).",
        "Limitation: the models were not tested without retrieval, so the study does not show whether RAG reduces hallucination."
      ],
      image: "/images/clinical-rag-cover.svg",
      sourceCode: "https://github.com/Jatin-nabhoya/clinical-rag-audit",
      paper: "https://github.com/Jatin-nabhoya/clinical-rag-audit/blob/main/docs/clinical_rag_paper.pdf"
    },
    {
      title: "Gym Equipment Detection with YOLOv7 — Fine-tuning a real-time object detector on a custom dataset",
      duration: "may-2026",
      tech: [
        "Python",
        "PyTorch",
        "YOLOv7",
        "Object Detection",
        "Transfer Learning",
        "Optuna",
        "Albumentations",
        "OpenCV",
        "torchmetrics",
        "scikit-learn"
      ],
      description: [
        "Built with a team. We made an end-to-end detection pipeline on a 203-image dataset we collected ourselves across five gym equipment classes (dumbbell, barbell, kettlebell, resistance band, pull-up bar), split 162/20/21 train/val/test with augmentation (flips, color jitter, mosaic).",
        "Established a domain-gap baseline using COCO-pretrained YOLOv7 with no fine-tuning (0.0005 mAP@0.5 — effectively blind), then lifted performance to ~0.45 mAP@0.5 through a two-phase staged strategy: freeze backbone + warm up detection head first, then unfreeze all layers for full end-to-end fine-tuning (50 epochs, early stopping at patience 15).",
        "Ran a 30-trial Optuna hyperparameter search over learning rate, weight decay, batch size, and augmentation strength, plus test-time augmentation at evaluation — wrote a custom PyTorch training loop instead of the stock YOLOv7 trainer for full control over the freeze/unfreeze schedule.",
        "Detection performance: COCO baseline 0.0005 → frozen-head fine-tuning ~0.20 → full fine-tuning ~0.45 mAP@0.5. Documented with training curves and a confusion matrix in a full project report (docs/report.pdf in repo)."
      ],
      image: "/images/yolov7-gym-cover.svg",
      sourceCode: "https://github.com/Jatin-nabhoya/YOLOv7_Gym_Equipment_Detection",
      report: "https://github.com/Jatin-nabhoya/YOLOv7_Gym_Equipment_Detection/blob/main/docs/report.pdf"
    },
    {
      title: "RidePulse | AWS-Based Data Engineering Pipeline (Medallion Architecture)",
      duration: "sep-2025",
      tech: [
        "AWS S3",
        "AWS EC2",
        "Mage.ai",
        "Apache Airflow",
        "AWS Glue (Crawler & Jobs)",
        "AWS Athena (CTAS)",
        "Amazon QuickSight",
        "Power BI",
        "Parquet",
        "Medallion Architecture"
      ],
      description: [
        "RidePulse is an AWS-native data engineering project that implements a three-layer medallion architecture (Raw, Silver, Gold) to transform real-world NYC TLC open-source CSV data into analytics-ready, high-quality datasets. The pipeline is designed to handle unstructured and semi-structured raw data, enforce schema consistency, and optimize data storage for analytical workloads.",
        "The ingestion layer stores raw NYC TLC CSV files in Amazon S3 (Raw layer). ETL orchestration is handled using Mage.ai deployed on AWS EC2, enabling modular, version-controlled pipelines. Schema discovery and validation are performed using AWS Glue Crawlers, followed by AWS Glue Jobs to transform data from CSV to columnar Parquet format, writing cleaned and standardized datasets to the Silver layer in S3.",
        "In the Gold layer, curated and aggregated datasets are modeled for analytics using Athena external tables and CTAS queries, enabling efficient querying and downstream consumption. The optimized datasets are visualized using Amazon QuickSight and Power BI, supporting exploratory data analysis and dashboard-driven insights. The project emphasizes data quality checks, schema evolution handling, storage optimization, and scalable ETL design, closely simulating production-grade data engineering systems.",
        "Automated the ETL stages with Airflow DAGs and AWS Glue jobs, using scheduled triggers, dependency management, and failure alerting so data moves bronze → silver → gold with zero manual handoffs, following CI/CD principles for data workflows.",
        "Delivered Power BI dashboards reporting pipeline throughput, demand behavior, and system performance for stakeholders."
      ],
      image: "/images/ridepulse.jpeg"

    },

    {
      title: "Healthcare Data Pipeline on Azure",
      duration: "Apr-2025",
      tech: [
        "Azure Data Lake Storage Gen2",
        "Azure Databricks (PySpark)",
        "Delta Lake",
        "Azure SQL Database",
        "Azure Data Factory"
      ],
      description: [
        "Designed an end-to-end data pipeline on Azure for healthcare Revenue Cycle Management (RCM), streamlining data ingestion, processing, and insights generation across multiple cloud services",
        "Processed and refined patient, provider, and transactional data using Data Factory, Databricks, and Delta Lake, with integrated Azure Synapse for analytics and Power BI for visualization",
        "Implemented medallion architecture (bronze, silver, gold layers) to ensure layered data governance, scalable processing, and real-time monitoring via Azure Monitor and custom logging solutions"
      ],
      image: "/images/healthcare-pipeline.webp"

    },
    {
      title: "Netflix Content Breakdown: Genres, Volumes, & Annual Releases",
      duration: "mar-2023",
      tech: [
        "PowerBI",
        "Numpy",
        "Pandas",
        "scikit-learn"
      ],
      description: [
        "Built a predictive model to analyze trends in Netflix content distribution.",
        "Developed interactive dashboards in Power BI, helping users visualize genre popularity and content volume.",
        "Applied Machine Learning techniques to forecast future content trends based on past data."
      ],
      image: "/images/netflix.webp",
      sourceCode: "https://github.com/Jatin-nabhoya/Netflix-Movie-TV-Show-data-Visualaztion"
    },
    {
      title: "Scholarship Verification Automation (SIH 2022 Finalist)",
      duration: "apr-2022",
      tech: [
        "Python",
        "MySQL",
        "Tesseract OCR",
        "AWS (S3, Translate)",
        "Django",
        "React.js"
      ],
      description: [
        // "Built an ML-powered document verification system using OCR and NLP, improving fraud detection accuracy by 30%.",
        // "Implemented deep learning models (CNN + RNN) to detect fraudulent documents, improving verification accuracy by 30%.",
        // "Integrated AWS S3 for secure document storage and AWS Translator for multilingual support, ensuring accessibility for diverse applicants.",
        // "Designed an interactive dashboard in React.js for real-time tracking of application status and document validation results.",
        // "Used statistical analysis to identify patterns in fraudulent applications, helping policymakers enhance verification strategies."
        
        "Built with my Smart India Hackathon team. We created a web application to streamline scholarship application and document submission processes, utilizing a DigiLocker API for secure document management.",  
        "Implemented with ReactJS for frontend interactivity, Django for backend logic, and MySQL for database management. Utilized AWS services including AWS Translator for multilingual support and AWS S3 for scalable storage solutions.",
        "Automated scholarship status notifications via email service integration.",
        "Automated the processing of student applications using Django, React, and AWS. The app supported AWS translate for multilingual support."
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
