import React, { useState, useEffect, useRef } from 'react';
import { CodeXml, Database, Globe, Network, Layers, Cloud, Workflow, Wrench, X, ArrowUpRight } from 'lucide-react';
import { skillsData, projectsData } from '../data/portfolioData';
import { getSkillLogo } from './TechLogos';

const skillApplications = {
  Python: [
    {
      projectId: 'smart-support-ai',
      explanation: 'Built the backend RAG customer support platform, complaint classification, sentiment analysis, and priority ranking workflows.'
    },
    {
      projectId: 'merchant-pilot-ai',
      explanation: 'Powered the FastAPI backend, Apriori market basket analysis, and revenue optimization logic.'
    },
    {
      projectId: 'deepfake-detection',
      explanation: 'Engineered the Django media forensics application with VGG16, MobileNet, and GRU deepfake classification models.'
    },
    {
      projectId: 'resume-analyzer',
      explanation: 'Built the NLP text preprocessing, TF-IDF vectorization, and Cosine Similarity matching pipeline.'
    },
    {
      title: 'BugFlow — Intelligent Software Defect Tracking System',
      badge: 'Infosys Springboard Internship',
      targetId: 'experience',
      explanation: 'Developing the full-stack defect tracking backend with resolution assistance, JWT authentication, and role-based access control.'
    }
  ],
  SQL: [
    {
      projectId: 'smart-support-ai',
      explanation: 'Used with SQLite for structured storage and querying of customer support tickets and knowledge base records.'
    },
    {
      projectId: 'merchant-pilot-ai',
      explanation: 'Used with SQLite and SQLAlchemy for e-commerce persistence and automated audit logging.'
    },
    {
      projectId: 'deepfake-detection',
      explanation: 'Used with MySQL for secure upload processing, media logging, and model output queues.'
    },
    {
      title: 'TradeSight Export Analytics',
      badge: 'Cynaris Solutions Internship',
      targetId: 'experience',
      explanation: 'Performed SQL-based data querying and KPI analysis for export shipment performance, inventory, and revenue insights.'
    }
  ],
  JavaScript: [
    {
      projectId: 'deepfake-detection',
      explanation: 'Implemented interactive frontend functionality for the Django media forensics web application.'
    },
    {
      projectId: 'classic-online-shop',
      explanation: 'Built the responsive React.js storefront, Node.js/Express.js backend, and REST API workflows.'
    }
  ],
  MySQL: [
    {
      projectId: 'deepfake-detection',
      explanation: 'Integrated MySQL for secure media upload processing, logging, and model output queues.'
    },
    {
      title: 'Expense Tracker Application',
      badge: 'Codtech IT Solutions Internship',
      targetId: 'experience',
      explanation: 'Managed structured expense records and CRUD data workflows using MySQL.'
    }
  ],
  PostgreSQL: [
    {
      title: 'BugFlow — Intelligent Software Defect Tracking System',
      badge: 'Infosys Springboard Internship',
      targetId: 'experience',
      explanation: 'Used as the relational database to store, assign, and track software defect records and role-based workflows.'
    }
  ],
  SQLite: [
    {
      projectId: 'smart-support-ai',
      explanation: 'Stored customer support tickets and application records in a lightweight SQLite database.'
    },
    {
      projectId: 'merchant-pilot-ai',
      explanation: 'Paired with SQLAlchemy for e-commerce product, order, and audit log persistence.'
    }
  ],
  HTML5: [
    {
      projectId: 'classic-online-shop',
      explanation: 'Structured the responsive online shopping interface and product browsing pages.'
    }
  ],
  CSS3: [
    {
      projectId: 'classic-online-shop',
      explanation: 'Styled the clean, responsive e-commerce storefront and shopping cart layouts.'
    }
  ],
  'React.js': [
    {
      projectId: 'merchant-pilot-ai',
      explanation: 'Architected the reactive client-side storefront connected to asynchronous FastAPI REST endpoints.'
    },
    {
      projectId: 'classic-online-shop',
      explanation: 'Built the responsive online shopping UI with product browsing, cart management, and order workflows.'
    },
    {
      title: 'BugFlow — Intelligent Software Defect Tracking System',
      badge: 'Infosys Springboard Internship',
      targetId: 'experience',
      explanation: 'Building role-specific frontend dashboards for defect reporting, assignment, and resolution tracking.'
    }
  ],
  Flask: [
    {
      projectId: 'smart-support-ai',
      explanation: 'Served the RAG customer support platform, ticket escalation pipelines, and administrative dashboard.'
    },
    {
      title: 'BugFlow — Intelligent Software Defect Tracking System',
      badge: 'Infosys Springboard Internship',
      targetId: 'experience',
      explanation: 'Developing Flask REST APIs, JWT authentication, and backend defect management workflows.'
    }
  ],
  Django: [
    {
      projectId: 'deepfake-detection',
      explanation: 'Engineered the full-stack media forensics web application following SDLC best practices.'
    }
  ],
  FastAPI: [
    {
      projectId: 'merchant-pilot-ai',
      explanation: 'Built asynchronous REST endpoints for product discovery, bundle recommendations, and checkout.'
    }
  ],
  'LLM APIs': [
    {
      projectId: 'smart-support-ai',
      explanation: 'Integrated Gemini to generate grounded, source-cited AI responses from retrieved knowledge base documents.'
    },
    {
      projectId: 'merchant-pilot-ai',
      explanation: 'Integrated Gemini for AI-powered product discovery and e-commerce intelligence.'
    }
  ],
  RAG: [
    {
      projectId: 'smart-support-ai',
      explanation: 'Implemented retrieval-augmented generation to produce grounded, verified responses from an enterprise knowledge base.'
    }
  ],
  FAISS: [
    {
      projectId: 'smart-support-ai',
      explanation: 'Built vector-based document retrieval using FAISS alongside Sentence Transformers embeddings.'
    }
  ],
  NumPy: [
    {
      projectId: 'smart-support-ai',
      explanation: 'Used for numerical vector and array operations in the document retrieval workflow.'
    },
    {
      projectId: 'deepfake-detection',
      explanation: 'Used for numerical preprocessing of facial frames and model evaluation data.'
    },
    {
      title: 'TradeSight Export Analytics',
      badge: 'Cynaris Solutions Internship',
      targetId: 'experience',
      explanation: 'Used for numerical data preprocessing and KPI computations on export performance datasets.'
    }
  ],
  Pandas: [
    {
      projectId: 'merchant-pilot-ai',
      explanation: 'Processed transactional itemset data for Apriori market basket analysis and bundle recommendations.'
    },
    {
      projectId: 'deepfake-detection',
      explanation: 'Handled structured tabular data within the media forensics analysis pipeline.'
    },
    {
      title: 'TradeSight Export Analytics',
      badge: 'Cynaris Solutions Internship',
      targetId: 'experience',
      explanation: 'Used for data preprocessing, exploratory data analysis, and shipment/revenue KPI dashboards.'
    }
  ],
  'Scikit-learn': [
    {
      projectId: 'merchant-pilot-ai',
      explanation: 'Applied machine learning and association analysis workflows for product bundling and revenue optimization.'
    }
  ],
  'REST APIs': [
    {
      projectId: 'merchant-pilot-ai',
      explanation: 'Connected the React.js storefront to asynchronous FastAPI endpoints and Razorpay payment verification.'
    },
    {
      projectId: 'classic-online-shop',
      explanation: 'Integrated React.js frontend and Node.js/Express.js backend workflows for products, cart, and orders.'
    },
    {
      title: 'BugFlow — Intelligent Software Defect Tracking System',
      badge: 'Infosys Springboard Internship',
      targetId: 'experience',
      explanation: 'Implementing secure REST APIs with JWT authentication and role-based access control.'
    }
  ],
  Git: [
    {
      projectId: 'classic-online-shop',
      explanation: 'Used for version control to maintain a structured and maintainable full-stack codebase.'
    }
  ]
};

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!selectedSkill) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedSkill(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedSkill]);

  const handleNavigateToProject = (targetElementId) => {
    setSelectedSkill(null);
    setTimeout(() => {
      const target = document.getElementById(targetElementId) || document.getElementById('projects');
      if (target) {
        const headerOffset = 84;
        const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: Math.max(0, targetPos), behavior: 'smooth' });
      }
    }, 80);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '50px 0px 0px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const getCategoryIcon = (category) => {
    const norm = (category || '').toLowerCase();
    const iconProps = { className: 'w-4 h-4 text-[#C68B96]', strokeWidth: 1.75 };
    if (norm.includes('programming')) {
      return <CodeXml {...iconProps} />;
    }
    if (norm.includes('database')) {
      return <Database {...iconProps} />;
    }
    if (norm.includes('web')) {
      return <Globe {...iconProps} />;
    }
    if (norm.includes('ai')) {
      return <Network {...iconProps} />;
    }
    if (norm.includes('librar')) {
      return <Layers {...iconProps} />;
    }
    if (norm.includes('cloud')) {
      return <Cloud {...iconProps} />;
    }
    if (norm.includes('concept')) {
      return <Workflow {...iconProps} />;
    }
    if (norm.includes('tool')) {
      return <Wrench {...iconProps} />;
    }
    return <CodeXml {...iconProps} />;
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative scroll-mt-20 sm:scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#18181B] dark:bg-[#18181B] text-[#F1EEEB] dark:text-[#F1EEEB] overflow-hidden transition-colors duration-300"
      role="region"
      aria-label="Technical Skills"
    >
      {/* Subtle Top Section Transition Divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />
<div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 font-sans">
        
        {/* Subsection Header: Technical Skills (28-32px, semibold) */}
        <div
          className="mb-10 sm:mb-12"
          style={{
            transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1), transform 800ms cubic-bezier(0.22, 1, 0.36, 1)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(25px)',
          }}
        >
          <h2 className="text-[30px] sm:text-[34px] font-semibold tracking-tight text-[#F1EEEB] dark:text-[#F1EEEB]">
            Technical Skills
          </h2>
          <p className="mt-2 text-sm text-[#BDB8BC]">
            Click any highlighted skill to explore where I&apos;ve applied it in my projects.
          </p>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {skillsData.map((group, idx) => {
            const staggerDelay = 100 + idx * 80;

            return (
              <div
                key={group.category}
                className="p-6 sm:p-7 rounded-[20px] bg-[#242428] dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] card-hover-subtle transition-all duration-300 shadow-[0_6px_24px_-4px_rgba(41,37,34,0.06)] dark:shadow-[0_6px_24px_-4px_rgba(0,0,0,0.3)] flex flex-col justify-between group"
                style={{
                  transition: 'opacity 750ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${staggerDelay}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(20px)',
                }}
              >
                <div>
                  {/* Category Title & Badge */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#34343A] dark:border-[#34343A]">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-[#242428] dark:bg-[#242428] border border-[#34343A] dark:border-[#34343A]">
                        {getCategoryIcon(group.category)}
                      </div>
                      <h3 className="text-sm font-bold text-[#F1EEEB] dark:text-[#F1EEEB] uppercase tracking-[0.14em]">
                        {group.category}
                      </h3>
                    </div>
                    <span className="text-[11px] text-[#BDB8BC] dark:text-[#BDB8BC] px-2 py-0.5 rounded-full bg-[#242428]/60 dark:bg-[#242428]">
                      {group.skills.length}
                    </span>
                  </div>

                  {/* Skills Grid/Pills with Official Colored Logos */}
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {group.skills.map((skill) => {
                      const logo = getSkillLogo(skill, "w-4 h-4 flex-shrink-0 transition-transform duration-200 ease-out group-hover/pill:scale-110");
                      const applications = skillApplications[skill];
                      const isInteractive = Boolean(applications && applications.length > 0);

                      if (isInteractive) {
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => setSelectedSkill(skill)}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#242428] hover:bg-[#2C2C32] border border-[#34343A] hover:border-[#C68B96] text-xs text-[#F1EEEB] font-medium pill-hover-effect transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs cursor-pointer shadow-2xs group/pill focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96]"
                            aria-label={`Explore projects using ${skill}`}
                          >
                            {logo}
                            <span className="group-hover/pill:text-[#C68B96] transition-colors duration-200">
                              {skill}
                            </span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C68B96]/70 group-hover/pill:bg-[#C68B96] transition-colors duration-200" aria-hidden="true" />
                          </button>
                        );
                      }

                      return (
                        <div
                          key={skill}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#242428]/80 dark:bg-[#242428] hover:bg-[#242428] dark:hover:bg-[#2C2C32] border border-[#34343A] dark:border-[#34343A] hover:border-[#C68B96] dark:hover:border-[#C68B96] text-xs text-[#F1EEEB] dark:text-[#F1EEEB] font-medium pill-hover-effect transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs cursor-default shadow-2xs group/pill"
                        >
                          {logo}
                          <span className="group-hover/pill:text-[#C68B96] dark:group-hover/pill:text-[#C68B96] transition-colors duration-200">
                            {skill}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Interactive Skill Explorer Popup */}
      {selectedSkill && skillApplications[selectedSkill] && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#18181B]/80 backdrop-blur-sm transition-opacity duration-200"
          onClick={() => setSelectedSkill(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedSkill} Project Applications`}
        >
          <div
            className="relative w-full max-w-lg max-h-[85vh] flex flex-col rounded-2xl bg-[#242428] border border-[#34343A] text-[#F1EEEB] shadow-2xl overflow-hidden font-sans transition-all duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popup Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#34343A] bg-[#1E1E22]">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 rounded-xl bg-[#242428] border border-[#34343A] flex-shrink-0">
                  {getSkillLogo(selectedSkill, 'w-5 h-5')}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-[#F1EEEB] truncate">
                    {selectedSkill}
                  </h3>
                  <p className="text-xs text-[#C68B96]">
                    Applied in {skillApplications[selectedSkill].length}{' '}
                    {skillApplications[selectedSkill].length === 1 ? 'project' : 'projects'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="p-2 rounded-lg text-[#BDB8BC] hover:text-[#F1EEEB] hover:bg-[#2C2C32] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96]"
                aria-label="Close Skill Explorer"
                title="Close (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Popup Body */}
            <div className="overflow-y-auto p-5 sm:p-6 space-y-3.5">
              {skillApplications[selectedSkill].map((app, index) => {
                const project = app.projectId
                  ? projectsData.find((p) => p.id === app.projectId)
                  : null;
                const displayBadge = project ? `Project ${project.number}` : app.badge;
                const displayTitle = project ? project.title : app.title;
                const targetElementId = project ? `project-${project.id}` : app.targetId;
                if (!displayTitle || !targetElementId) return null;

                return (
                  <div
                    key={app.projectId || `${app.title}-${index}`}
                    className="p-4 rounded-xl bg-[#18181B]/70 border border-[#34343A] hover:border-[#C68B96]/70 transition-colors duration-200 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C68B96]">
                          {displayBadge}
                        </span>
                        <h4 className="text-sm sm:text-base font-semibold text-[#F1EEEB] leading-snug mt-0.5">
                          {displayTitle}
                        </h4>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#BDB8BC] leading-relaxed">
                      {app.explanation}
                    </p>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => handleNavigateToProject(targetElementId)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#18181B] bg-[#C68B96] hover:bg-[#D9BD96] active:scale-[0.98] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C68B96]"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
