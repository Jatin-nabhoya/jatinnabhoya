import React from 'react';
import PropTypes from 'prop-types';

const ProjectLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="border border-[#C778DD] px-4 py-2 hover:bg-[#C778DD] hover:text-white transition-colors"
  >
    {children}
  </a>
);

ProjectLink.propTypes = {
  href: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

const ProjectCard = ({ title, subtitle, duration, image, problem, built, result, tech, links }) => (
  <article className="border border-[#ABB2BF] hover:border-[#C778DD] transition-colors flex flex-col">
    <div className="aspect-video overflow-hidden bg-[#1E2127]">
      <img src={image} alt="" loading="lazy" className="w-full h-full object-contain" />
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <p className="text-[#C778DD] text-sm mb-1">{duration}</p>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-[#ABB2BF] text-sm mt-1 mb-4">{subtitle}</p>
      <dl className="space-y-3 text-[#ABB2BF] mb-4">
        <div>
          <dt className="text-white font-semibold">Problem</dt>
          <dd>{problem}</dd>
        </div>
        <div>
          <dt className="text-white font-semibold">What we built</dt>
          <dd>{built}</dd>
        </div>
        <div>
          <dt className="text-white font-semibold">Result</dt>
          <dd>{result}</dd>
        </div>
      </dl>
      <p className="text-sm text-[#C778DD] mb-6">{tech.join(' · ')}</p>
      <div className="flex flex-wrap gap-4 mt-auto">
        {links.map((link) => (
          <ProjectLink key={link.href} href={link.href}>{link.label}</ProjectLink>
        ))}
      </div>
    </div>
  </article>
);

ProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  duration: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  problem: PropTypes.string.isRequired,
  built: PropTypes.string.isRequired,
  result: PropTypes.string.isRequired,
  tech: PropTypes.arrayOf(PropTypes.string).isRequired,
  links: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
  })).isRequired,
};

const github = 'https://github.com/Jatin-nabhoya';

const projects = [
  {
    title: 'Clinical RAG Hallucination Audit',
    subtitle: 'Team research project with a paper',
    duration: 'Apr 2026 – May 2026',
    image: '/images/clinical-rag-cover.svg',
    problem: 'How do open-source language models fail when they answer clinical questions from retrieved documents?',
    built: 'A RAG pipeline over 110 open-access medical documents. We ran Llama-3-8B, Mistral-7B and Phi-3-mini on 110 questions in four tiers and labeled all 330 answers with a seven-category taxonomy.',
    result: 'The main failure was over-refusal (35–55% of answers), not made-up answers (1.8% or less). Mistral-7B was the most reliable, with 52.7% of answers correct.',
    tech: ['Python', 'LangChain', 'FAISS', 'PubMedBERT', 'Hugging Face Transformers', '4-bit quantization'],
    links: [
      { label: 'Read Paper', href: `${github}/clinical-rag-audit/blob/main/docs/clinical_rag_paper.pdf` },
      { label: 'Source Code', href: `${github}/clinical-rag-audit` },
    ],
  },
  {
    title: 'Radiology Report RAG',
    subtitle: 'Team project. Research prototype, not for clinical use',
    duration: 'Oct 2026 – Dec 2026',
    image: '/images/radiology-report-rag-cover.svg',
    problem: 'Does a medical vision-language model write more accurate chest X-ray reports when it first reads reports from similar past X-rays?',
    built: 'A retrieval pipeline that finds similar X-rays with BioViL-T and FAISS, then has LLaVA-Med 7B write the findings. A final step picks the draft that agrees most with the others and shortens it.',
    result: 'On 640 test X-rays, retrieval raised RadGraph F1, a clinical accuracy score, from 0.164 to 0.273. The final system reached 0.287 without any extra training.',
    tech: ['Python', 'PyTorch', 'LLaVA-Med', 'BioViL-T', 'FAISS', 'Hugging Face', '4-bit quantization'],
    links: [{ label: 'Source Code', href: `${github}/Radiology_Report_RAG` }],
  },
  {
    title: 'Video Caption Generation',
    subtitle: 'Team capstone project with a paper',
    duration: 'Sep 2026 – Nov 2026',
    image: '/images/video-captioning-cover.svg',
    problem: 'Which vision-language models describe short videos best, and what actually improves their captions?',
    built: 'We fine-tuned CLIP4Clip, GIT, BLIP-2 and Qwen2.5-VL on one 16 GB GPU, then tested retrieval, a temporal adapter, re-ranking and SG-RQF, our own retrieval method for BLIP-2.',
    result: 'Fine-tuning raised BLIP-2, the best model, from 49.1 to 178.3 CIDEr on MSVD. Retrieval gave Qwen2.5-VL a significant gain of 5.9 to 13.8 points. SG-RQF did not beat fine-tuned BLIP-2.',
    tech: ['Python', 'PyTorch', 'Hugging Face Transformers', 'QLoRA', 'FAISS', 'Bootstrap and permutation tests'],
    links: [
      { label: 'Read Paper', href: `${github}/Video_Caption_Generation/blob/main/docs/Improving_Video_Captioning_with_Vision-Language_Models.pdf` },
      { label: 'Source Code', href: `${github}/Video_Caption_Generation` },
    ],
  },
  {
    title: 'Keshav Cup Tournament Platform',
    subtitle: 'Used by 500+ players, volunteers and organizers',
    duration: 'Oct 2026',
    image: '/images/keshav-cup.webp',
    problem: 'A volleyball tournament needed hundreds of matches scheduled across limited courts, with fair rest gaps and referee workloads.',
    built: 'Scheduling, seeded double-elimination brackets, live score displays and a 14-rule engine that assigns referees.',
    result: 'An audit on real tournament data showed most referee slots were left unfilled. A new assignment method fixed this and was checked on 6-, 7- and 8-court setups.',
    tech: ['Django REST Framework', 'PostgreSQL', 'Celery', 'Redis', 'React', 'TypeScript'],
    links: [{ label: 'Open App (login needed)', href: 'https://tournament-management-system-beta.vercel.app/' }],
  },
  {
    title: 'Scholarship Document Verification',
    subtitle: 'National finalist, Smart India Hackathon 2022. Built with my hackathon team',
    duration: 'Apr 2022 – Aug 2022',
    image: '/images/scholarship-cover.svg',
    problem: 'Checking scholarship documents by hand is slow for students and staff.',
    built: 'A web application where students connect DigiLocker and apply. It reads each document with OCR, translates Gujarati to English and stores files in AWS S3.',
    result: 'National finalist in a government-run hackathon. Documents that fail the automatic check can go to manual review.',
    tech: ['React', 'Django REST Framework', 'MySQL', 'Tesseract OCR', 'AWS S3', 'AWS Translate'],
    links: [{ label: 'Source Code', href: `${github}/VerifyScholar` }],
  },
  {
    title: 'Gym Equipment Detection',
    subtitle: 'Team deep learning project',
    duration: 'Spring 2026',
    image: '/images/yolov7-gym-cover.svg',
    problem: 'A standard object detector could not recognize gym equipment at all.',
    built: 'We collected and labeled 203 images of five equipment types, then fine-tuned YOLOv7 in two stages with an Optuna hyperparameter search.',
    result: 'Accuracy (mAP@0.5) rose from 0.0005 to about 0.45 on a small 21-image test set.',
    tech: ['Python', 'PyTorch', 'YOLOv7', 'Optuna', 'Albumentations', 'OpenCV'],
    links: [
      { label: 'Read Report', href: `${github}/YOLOv7_Gym_Equipment_Detection/blob/main/docs/report.pdf` },
      { label: 'Source Code', href: `${github}/YOLOv7_Gym_Equipment_Detection` },
    ],
  },
];

const moreProjects = [
  {
    title: 'RidePulse',
    text: 'AWS data pipeline that turns New York taxi data into analytics tables with S3, Glue, Athena, Airflow and Power BI.',
  },
  {
    title: 'Healthcare Data Pipeline',
    text: 'Azure pipeline for healthcare billing data with Data Factory, Databricks (PySpark) and Delta Lake.',
  },
];

const Projects = () => (
  <section id="projects" className="py-16 px-4 md:px-8">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">
        <span className="text-[#C778DD]">#</span>projects
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
      <h3 className="text-xl font-bold mt-12 mb-4">Data engineering projects</h3>
      <ul className="space-y-3 text-[#ABB2BF]">
        {moreProjects.map((project) => (
          <li key={project.title}>
            <span className="text-white font-semibold">{project.title}:</span> {project.text}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;
