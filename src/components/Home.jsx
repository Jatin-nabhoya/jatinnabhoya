import React from 'react';

const results = [
  { value: '330', label: 'clinical answers from three language models audited for hallucination' },
  { value: '0.164 → 0.287', label: 'RadGraph F1, a clinical accuracy score, for AI-written X-ray reports' },
  { value: '49.1 → 178.3', label: 'CIDEr, a caption quality score, after fine-tuning BLIP-2 on video' },
];

const buttonBase = 'border px-4 py-2 hover:text-white transition-colors';

const Home = () => (
  <section id="home" className="pt-28 pb-12 px-4 md:px-8 overflow-x-hidden">
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        <div className="md:w-3/5 space-y-6">
          <h1 className="text-3xl lg:text-5xl font-mono">
            <span className="block">Jatin Nabhoya</span>
            <span className="block mt-3 text-2xl lg:text-4xl text-[#C778DD]">AI &amp; Machine Learning Engineer</span>
          </h1>
          <p className="text-lg text-white">
            I build AI systems for medical data and test where they fail.
          </p>
          <p className="text-[#ABB2BF]">
            MS in Data Science, plus 1.5 years as a Data Scientist. I work with RAG, LLM evaluation and fine-tuning in Python, PyTorch and AWS.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className={`${buttonBase} border-[#C778DD] bg-[#C778DD]/20 hover:bg-[#C778DD]`}>
              See my projects
            </a>
            <a href="https://github.com/Jatin-nabhoya" target="_blank" rel="noopener noreferrer" className={`${buttonBase} border-[#ABB2BF] hover:border-[#C778DD]`}>
              GitHub
            </a>
            <a href="https://linkedin.com/in/jatin-nabhoya" target="_blank" rel="noopener noreferrer" className={`${buttonBase} border-[#ABB2BF] hover:border-[#C778DD]`}>
              LinkedIn
            </a>
            <a href="#contact" className={`${buttonBase} border-[#ABB2BF] hover:border-[#C778DD]`}>
              Contact me
            </a>
          </div>
        </div>
        <img
          src="/images/myphoto.jpeg"
          alt="Jatin Nabhoya"
          className="w-40 h-40 md:w-72 md:h-72 object-cover object-top border border-[#C778DD]"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-12">
        {results.map((result) => (
          <div key={result.value} className="border border-[#ABB2BF] p-4">
            <p className="text-2xl font-bold text-[#C778DD]">{result.value}</p>
            <p className="text-[#ABB2BF] text-sm mt-1">{result.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Home;
