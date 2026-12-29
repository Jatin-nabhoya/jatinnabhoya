import React from 'react';
import PropTypes from 'prop-types';

const CertificateCard = ({ title, issuer, issueDate, credentialId, skills, image, verifyLink }) => (
  <div className="border border-[#ABB2BF] group hover:border-[#C778DD] transition-colors h-full">
    <div className="aspect-[4/3] bg-[#282C33] overflow-hidden">
      <img 
        src={image} 
        alt={title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
    </div>
    <div className="p-4">
      <h3 className="text-lg font-bold text-white mb-1 line-clamp-2">{title}</h3>
      <div className="space-y-1 mb-3">
        <p className="text-[#C778DD] text-sm">{issuer}</p>
        <p className="text-[#ABB2BF] text-xs">Issued {issueDate}</p>
        {credentialId && (
          <p className="text-[#ABB2BF] text-xs">
            ID: <span className="text-[#C778DD]">{credentialId}</span>
          </p>
        )}
      </div>
      {skills && skills.length > 0 && (
        <div className="mb-3">
          <div className="flex flex-wrap gap-1">
            {skills.slice(0, 3).map((skill, index) => (
              <span key={index} className="text-xs text-[#C778DD]">#{skill}</span>
            ))}
            {skills.length > 3 && <span className="text-xs text-[#ABB2BF]">+{skills.length - 3}</span>}
          </div>
        </div>
      )}
      {verifyLink && (
        <a
          href={verifyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border border-[#C778DD] px-3 py-1 text-sm hover:bg-[#C778DD] hover:text-white transition-colors"
        >
          View →
        </a>
      )}
    </div>
  </div>
);

CertificateCard.propTypes = {
  title: PropTypes.string.isRequired,
  issuer: PropTypes.string.isRequired,
  issueDate: PropTypes.string.isRequired,
  credentialId: PropTypes.string,
  skills: PropTypes.arrayOf(PropTypes.string),
  image: PropTypes.string.isRequired,
  verifyLink: PropTypes.string
};

const Certificates = () => {
  const certificates = [
    {
      title: "Machine Learning Specialization",
      issuer: "DeepLearning.AI and Stanford Online",
      issueDate: "Mar 2025",
      image: "/images/cert-ml-specialization.webp",
      verifyLink: "https://www.coursera.org/account/accomplishments/specialization/8Y1LCFGYFUQN"
    },
    {
      title: "Python for Data Science",
      issuer: "NPTEL, IIT Madras",
      issueDate: "Feb 2022",
      image: "/images/cert-nptel-python.webp"
    },
    {
      title: "SQL (Intermediate)",
      issuer: "HackerRank",
      issueDate: "Jul 2022",
      image: "/images/cert-hackerrank-sql.webp",
      verifyLink: "https://www.hackerrank.com/certificates/1bc6ebb718f4"
    }
  ];

  return (
    <section id="certificates" className="py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">
          <span className="text-[#C778DD]">#</span>certificates
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {certificates.map((cert, index) => (
            <CertificateCard key={index} {...cert} />
          ))}
        </div>
        <p className="text-[#ABB2BF] mt-8">
          <span className="text-white font-semibold">Article:</span>{' '}
          <a
            href="https://medium.com/@jvnabhoya/cosine-similarity-the-secret-sauce-of-recommendation-systems-a1b5a11c236f"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C778DD] hover:underline"
          >
            Cosine Similarity: The Secret Sauce of Recommendation Systems
          </a>{' '}
          (Medium, Feb 2025)
        </p>
      </div>
    </section>
  );
};

export default Certificates; 