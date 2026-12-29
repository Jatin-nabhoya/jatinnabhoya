import React from 'react';

const skills = {
  'LLMs and RAG': 'Retrieval-Augmented Generation (RAG), LangChain, FAISS, Hugging Face Transformers, Sentence Transformers, LLM evaluation, prompt engineering, QLoRA fine-tuning, 4-bit quantization',
  'Machine learning': 'PyTorch, scikit-learn, vision-language models, computer vision (YOLOv7, OpenCV), Optuna, hypothesis testing',
  'Languages and databases': 'Python, SQL, PostgreSQL, MySQL',
  'Cloud and data': 'AWS (EC2, Lambda, S3, Glue, Athena), PySpark, Apache Airflow, Power BI',
  'Software': 'Django, REST APIs, React, Git',
};

const education = [
  {
    degree: 'MS in Data Science',
    school: 'University of New Haven, Connecticut',
    detail: 'Jan 2025 – Dec 2026 · GPA 4.00',
  },
  {
    degree: 'BTech in Computer Engineering',
    school: 'RK University, Gujarat, India',
    detail: 'Aug 2020 – Mar 2024 · GPA 3.3',
  },
];

const About = () => (
  <section id="about" className="py-16 px-4 md:px-8">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">
        <span className="text-[#C778DD]">#</span>about
      </h2>
      <div className="text-[#ABB2BF] space-y-4 max-w-3xl mb-12">
        <p>
          I work on AI for healthcare. My recent team projects tested how language models handle clinical questions, chest X-ray reports and video. I care most about measuring where a model fails, then fixing that.
        </p>
        <p>
          Before my master&apos;s, I spent a year and a half as a Data Scientist at Weneura FutureTech, where I put models into production on AWS and automated data pipelines.
        </p>
        <p>
          I&apos;m looking for full-time AI Engineer, Machine Learning Engineer and Data Scientist roles, and I&apos;m open to relocating in the US.
        </p>
      </div>

      <h3 id="skills" className="text-xl font-bold mb-4">Skills</h3>
      <dl className="border border-[#ABB2BF] divide-y divide-[#ABB2BF]/40 mb-12">
        {Object.entries(skills).map(([group, list]) => (
          <div key={group} className="p-4 md:flex md:gap-6">
            <dt className="text-[#C778DD] font-semibold md:w-56 md:flex-shrink-0">{group}</dt>
            <dd className="text-[#ABB2BF]">{list}</dd>
          </div>
        ))}
      </dl>

      <h3 className="text-xl font-bold mb-4">Education</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {education.map((item) => (
          <div key={item.degree} className="border border-[#ABB2BF] p-4">
            <p className="text-lg font-bold">{item.degree}</p>
            <p className="text-[#C778DD]">{item.school}</p>
            <p className="text-[#ABB2BF] text-sm">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
