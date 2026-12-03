import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  ExternalLink,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  Github,
  Globe,
  Laptop,
  Layers,
  Lightbulb,
  Lock,
  MonitorSmartphone,
  PlayCircle,
  Smartphone,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  featuredProjects,
  type Project,
  type ProjectCategory,
} from '../data/projects';
import {
  fetchRepoActivity,
  formatRelativeTime,
  parseGithubRepo,
  type RepoActivityResult,
} from '../lib/github';

type FilterOption = 'All' | ProjectCategory;
type ModalTab = 'overview' | 'features' | 'architecture' | 'video' | 'commits';

const filterOptions: FilterOption[] = ['All', 'Mobile', 'Laptop & Desktop', 'Cross-Platform'];

function getCategoryIcon(category: FilterOption) {
  switch (category) {
    case 'Mobile':
      return Smartphone;
    case 'Laptop & Desktop':
      return Laptop;
    case 'Cross-Platform':
      return MonitorSmartphone;
    default:
      return null;
  }
}

export function ModernProjects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [repoActivity, setRepoActivity] = useState<RepoActivityResult | null>(null);
  const [repoLoading, setRepoLoading] = useState(false);

  const filteredProjects =
    activeFilter === 'All'
      ? featuredProjects
      : featuredProjects.filter((project) => project.category === activeFilter);

  const openProjectModal = (project: Project) => {
    setSelectedProject(project);
    setActiveTab('overview');
    setActiveMediaIndex(0);
    setActiveVideoIndex(0);
    setRepoActivity(null);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const parsed = parseGithubRepo(selectedProject.githubUrl);
    if (!parsed) {
      setRepoActivity(null);
      setRepoLoading(false);
      return;
    }

    let cancelled = false;
    setRepoLoading(true);
    fetchRepoActivity(parsed.owner, parsed.repo)
      .then((res) => {
        if (!cancelled) setRepoActivity(res);
      })
      .finally(() => {
        if (!cancelled) setRepoLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const handleNextMedia = () => {
    if (!selectedProject) return;
    setActiveMediaIndex((prev) => (prev + 1) % selectedProject.gallery.length);
  };

  const handlePrevMedia = () => {
    if (!selectedProject) return;
    setActiveMediaIndex(
      (prev) => (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length
    );
  };

  return (
    <section id="projects" className="relative py-32 overflow-hidden bg-transparent">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-pink-500 rounded-full filter blur-3xl opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-400 text-sm font-semibold mb-4"
          >
            Portfolio
          </motion.span>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
              Featured Projects
            </span>
          </h2>

          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A closer look at the systems I&apos;ve designed and built—click any project to explore
            its architecture, features, and engineering challenges.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {filterOptions.map((option) => {
            const count =
              option === 'All'
                ? featuredProjects.length
                : featuredProjects.filter((p) => p.category === option).length;
            const isActive = activeFilter === option;
            const CategoryIcon = getCategoryIcon(option);

            return (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border cursor-pointer ${isActive
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-transparent shadow-lg shadow-purple-500/25'
                    : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:border-white/20'
                  }`}
              >
                {CategoryIcon && <CategoryIcon className="w-4 h-4" />}
                <span>{option}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-gray-400'
                    }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div
          className={`grid gap-8 ${filteredProjects.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const visibleTags = project.tags.slice(0, 4);
              const remainingTags = project.tags.length - visibleTags.length;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ y: -8 }}
                  className="group relative cursor-pointer h-full"
                  onClick={() => openProjectModal(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProjectModal(project);
                    }
                  }}
                >
                  <div className="relative h-full flex flex-col bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-white/25 transition-all duration-300 shadow-lg hover:shadow-purple-500/10">
                    {/* Project Image / Brand Cover */}
                    <div
                      className={`relative h-52 overflow-hidden shrink-0 ${project.brandBgClass ?? 'bg-slate-950'}`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-black/15 to-transparent z-10"></div>

                      {project.iconMark && project.wordmark ? (
                        <div className="relative w-full h-full flex flex-col items-center justify-center gap-3 px-6 pt-4 pb-2 group-hover:scale-105 transition-transform duration-500">
                          {project.brandGlowStyle && (
                            <div
                              className="absolute inset-0"
                              style={{ background: project.brandGlowStyle }}
                            ></div>
                          )}
                          <img
                            src={project.iconMark}
                            alt={`${project.title} emblem`}
                            className="relative z-10 h-20 w-auto object-contain drop-shadow-[0_8px_24px_rgba(220,38,38,0.35)]"
                          />
                          <img
                            src={project.wordmark}
                            alt={`${project.title} wordmark`}
                            className="relative z-10 h-6 w-auto object-contain"
                          />
                        </div>
                      ) : project.logo && project.logoShape === 'circle' ? (
                        <div className="relative w-full h-full flex items-center justify-center p-6 pt-8 group-hover:scale-105 transition-transform duration-500">
                          {project.brandGlowStyle && (
                            <div
                              className="absolute inset-0"
                              style={{ background: project.brandGlowStyle }}
                            ></div>
                          )}
                          <img
                            src={project.logo}
                            alt={`${project.title} logo`}
                            className="relative z-10 w-32 h-32 rounded-full object-cover ring-2 ring-amber-300/40 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
                          />
                        </div>
                      ) : project.logo && project.logoShape === 'wide' ? (
                        <div className="relative w-full h-full flex items-center justify-center px-8 pt-6 pb-2 group-hover:scale-105 transition-transform duration-500">
                          {project.brandGlowStyle && (
                            <div
                              className="absolute inset-0"
                              style={{ background: project.brandGlowStyle }}
                            ></div>
                          )}
                          <img
                            src={project.logo}
                            alt={`${project.title} logo`}
                            className="relative z-10 max-w-[230px] max-h-24 w-auto object-contain drop-shadow-[0_6px_20px_rgba(14,165,233,0.3)]"
                          />
                        </div>
                      ) : project.logo && project.logoShape === 'rounded' ? (
                        <div className="relative w-full h-full flex items-center justify-center p-6 pt-8 group-hover:scale-105 transition-transform duration-500">
                          {project.brandGlowStyle && (
                            <div
                              className="absolute inset-0"
                              style={{ background: project.brandGlowStyle }}
                            ></div>
                          )}
                          <img
                            src={project.logo}
                            alt={`${project.title} logo`}
                            className="relative z-10 h-32 w-auto object-contain drop-shadow-[0_12px_28px_rgba(37,99,235,0.4)]"
                          />
                        </div>
                      ) : (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      )}

                      {/* Status Badge */}
                      <div className="absolute top-4 left-4 z-30 inline-flex items-center gap-2 px-3 py-1 bg-slate-950/75 backdrop-blur-md border border-white/15 rounded-full text-xs font-medium text-white">
                        <span
                          className={`w-2 h-2 rounded-full ${project.status === 'Live'
                              ? 'bg-emerald-400 animate-pulse'
                              : 'bg-amber-400'
                            }`}
                        ></span>
                        {project.status}
                      </div>

                      {/* Category Badge */}
                      {(() => {
                        const BadgeIcon = getCategoryIcon(project.category);
                        return (
                          <div
                            className={`absolute top-4 right-4 z-30 inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r ${project.gradient} rounded-full text-white text-xs font-semibold shadow-md`}
                          >
                            {BadgeIcon && <BadgeIcon className="w-3.5 h-3.5" />}
                            {project.category}
                          </div>
                        );
                      })()}

                      {/* Overlay on Hover */}
                      <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center gap-3">
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 border border-white/25 rounded-full text-white text-sm font-semibold backdrop-blur-md">
                          <Sparkles className="w-4 h-4" />
                          View Case Study
                        </span>

                        {project.liveUrl && (
                          <motion.a
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live demo for ${project.title}`}
                            className="p-2.5 bg-white/15 backdrop-blur-md border border-white/25 rounded-full text-white hover:bg-white/25 transition-all"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </motion.a>
                        )}

                        {project.githubUrl && (
                          <motion.a
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View source code for ${project.title}`}
                            className="p-2.5 bg-white/15 backdrop-blur-md border border-white/25 rounded-full text-white hover:bg-white/25 transition-all"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Github className="w-4 h-4" />
                          </motion.a>
                        )}
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="mb-3 flex items-start gap-3">
                        {project.logo && project.logoShape !== 'wide' && (
                          <img
                            src={project.logo}
                            alt={`${project.title} logo`}
                            className={`w-11 h-11 border border-white/15 shrink-0 shadow-md ${project.logoShape === 'circle'
                                ? 'rounded-full object-cover'
                                : 'rounded-xl object-contain bg-slate-950/80 p-1'
                              }`}
                          />
                        )}
                        <div className="min-w-0">
                          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all">
                            {project.title}
                          </h3>
                          <p className="text-xs font-medium text-purple-300/80">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-gray-400 mb-5 leading-relaxed line-clamp-3">
                        {project.shortDescription}
                      </p>

                      {/* Metadata Strip */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5 text-xs text-gray-300">
                        <div className="flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5 text-purple-400" />
                          <span>{project.role}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{project.features.length} Key Features</span>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {visibleTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300"
                          >
                            {tag}
                          </span>
                        ))}
                        {remainingTags > 0 && (
                          <span className="px-2.5 py-1 bg-purple-500/15 border border-purple-500/30 rounded-full text-xs text-purple-300 font-medium">
                            +{remainingTags} more
                          </span>
                        )}
                      </div>

                      {/* Card Footer Affordance */}
                      <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between text-sm">
                        <span className="text-gray-400 group-hover:text-white transition-colors font-medium">
                          Explore Details
                        </span>
                        <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* Bottom Gradient Line */}
                    <div
                      className={`h-1 bg-gradient-to-r ${project.gradient} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                    ></div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-6">Want to see more of my work?</p>
          <motion.a
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168, 85, 247, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/DreiFinity"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold shadow-lg"
          >
            <Github className="w-5 h-5" />
            View GitHub Profile
          </motion.a>
        </motion.div>
      </div>

      {/* Case-Study Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative w-full max-w-4xl bg-slate-900/95 backdrop-blur-xl border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 p-2.5 bg-slate-950/75 border border-white/15 text-white rounded-full hover:bg-slate-800 transition-colors z-30 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Scrollable Content */}
              <div className="overflow-y-auto flex-1">
                {/* Media / Gallery Banner */}
                {(() => {
                  const activeMedia = selectedProject.gallery[activeMediaIndex];
                  const isContain = activeMedia?.fit === 'contain';
                  const bannerBg = activeMedia?.bgClass ?? 'bg-slate-950';

                  return (
                    <div className={`relative h-60 md:h-72 w-full ${bannerBg} overflow-hidden`}>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent z-10 pointer-events-none"></div>
                      {isContain && selectedProject.iconMark && selectedProject.wordmark && activeMediaIndex === 0 ? (
                        <div className="relative w-full h-full flex flex-col items-center justify-center gap-4 px-8 pb-6">
                          {selectedProject.brandGlowStyle && (
                            <div
                              className="absolute inset-0"
                              style={{ background: selectedProject.brandGlowStyle }}
                            ></div>
                          )}
                          <img
                            src={selectedProject.iconMark}
                            alt={`${selectedProject.title} emblem`}
                            className="relative z-10 h-28 md:h-32 w-auto object-contain drop-shadow-[0_10px_30px_rgba(220,38,38,0.4)]"
                          />
                          <img
                            src={selectedProject.wordmark}
                            alt={`${selectedProject.title} wordmark`}
                            className="relative z-10 h-7 md:h-8 w-auto object-contain"
                          />
                        </div>
                      ) : isContain && selectedProject.logoShape === 'circle' ? (
                        <div className="relative w-full h-full flex items-center justify-center p-8 pb-12">
                          {selectedProject.brandGlowStyle && (
                            <div
                              className="absolute inset-0"
                              style={{ background: selectedProject.brandGlowStyle }}
                            ></div>
                          )}
                          <img
                            src={activeMedia?.src ?? selectedProject.image}
                            alt={activeMedia?.caption ?? selectedProject.title}
                            className="relative z-10 w-40 h-40 md:w-44 md:h-44 rounded-full object-cover ring-2 ring-amber-300/45 shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
                          />
                        </div>
                      ) : isContain && selectedProject.logoShape === 'wide' ? (
                        <div className="relative w-full h-full flex items-center justify-center px-10 pb-8">
                          {selectedProject.brandGlowStyle && (
                            <div
                              className="absolute inset-0"
                              style={{ background: selectedProject.brandGlowStyle }}
                            ></div>
                          )}
                          <img
                            src={activeMedia?.src ?? selectedProject.image}
                            alt={activeMedia?.caption ?? selectedProject.title}
                            className="relative z-10 max-w-[300px] md:max-w-[340px] max-h-32 w-auto object-contain drop-shadow-[0_8px_24px_rgba(14,165,233,0.3)]"
                          />
                        </div>
                      ) : isContain && selectedProject.logoShape === 'rounded' ? (
                        <div className="relative w-full h-full flex items-center justify-center p-8 pb-12">
                          {selectedProject.brandGlowStyle && (
                            <div
                              className="absolute inset-0"
                              style={{ background: selectedProject.brandGlowStyle }}
                            ></div>
                          )}
                          <img
                            src={activeMedia?.src ?? selectedProject.image}
                            alt={activeMedia?.caption ?? selectedProject.title}
                            className="relative z-10 h-40 md:h-44 w-auto object-contain drop-shadow-[0_14px_36px_rgba(37,99,235,0.4)]"
                          />
                        </div>
                      ) : (
                        <img
                          src={activeMedia?.src ?? selectedProject.image}
                          alt={activeMedia?.caption ?? selectedProject.title}
                          className={`w-full h-full ${isContain ? 'object-contain p-8' : 'object-cover'}`}
                        />
                      )}

                      {/* Gallery Navigation (shown automatically when multiple screenshots exist) */}
                      {selectedProject.gallery.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={handlePrevMedia}
                            aria-label="Previous screenshot"
                            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-slate-950/70 border border-white/15 text-white hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNextMedia}
                            aria-label="Next screenshot"
                            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-slate-950/70 border border-white/15 text-white hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </>
                      )}

                      {/* Banner Caption & Dots */}
                      <div className="absolute bottom-4 left-6 right-6 z-20 flex items-center justify-between gap-4">
                        <span className="text-xs text-gray-300 bg-slate-950/70 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full">
                          {selectedProject.gallery[activeMediaIndex]?.caption}
                        </span>

                        {selectedProject.gallery.length > 1 && (
                          <div className="flex items-center gap-1.5">
                            {selectedProject.gallery.map((media, idx) => (
                              <button
                                key={media.src + idx}
                                type="button"
                                onClick={() => setActiveMediaIndex(idx)}
                                aria-label={`View screenshot ${idx + 1}`}
                                className={`h-2 rounded-full transition-all cursor-pointer ${idx === activeMediaIndex
                                    ? 'w-6 bg-purple-400'
                                    : 'w-2 bg-white/30 hover:bg-white/60'
                                  }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}

                {/* Main Case-Study Body */}
                <div className="p-6 md:p-8 space-y-8">
                  {/* Header Metadata */}
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      {(() => {
                        const ModalCategoryIcon = getCategoryIcon(selectedProject.category);
                        return (
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${selectedProject.gradient}`}
                          >
                            {ModalCategoryIcon && <ModalCategoryIcon className="w-3.5 h-3.5" />}
                            {selectedProject.category}
                          </span>
                        );
                      })()}

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-gray-200">
                        <span
                          className={`w-2 h-2 rounded-full ${selectedProject.status === 'Live'
                              ? 'bg-emerald-400 animate-pulse'
                              : 'bg-amber-400'
                            }`}
                        ></span>
                        {selectedProject.status}
                      </span>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs text-gray-300 bg-white/5 border border-white/10">
                        <Briefcase className="w-3.5 h-3.5 text-purple-400" />
                        {selectedProject.role}
                      </span>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs text-gray-300 bg-white/5 border border-white/10">
                        <Clock className="w-3.5 h-3.5 text-cyan-400" />
                        {selectedProject.timeline} · {selectedProject.projectType}
                      </span>

                      {selectedProject.videos && selectedProject.videos.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setActiveTab('video')}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${activeTab === 'video'
                              ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                              : 'bg-rose-500/15 border border-rose-500/35 text-rose-300 hover:bg-rose-500/25 hover:text-white'
                            }`}
                        >
                          <PlayCircle className="w-3.5 h-3.5" />
                          {selectedProject.videos.length > 1
                            ? `Watch Demo Videos (${selectedProject.videos.length})`
                            : 'Watch Promo Video'}
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-4">
                      {selectedProject.logo && selectedProject.logoShape !== 'wide' && (
                        <img
                          src={selectedProject.logo}
                          alt={`${selectedProject.title} logo`}
                          className={`w-14 h-14 md:w-16 md:h-16 border border-white/15 shrink-0 shadow-lg ${selectedProject.logoShape === 'circle'
                              ? 'rounded-full object-cover'
                              : 'rounded-2xl object-contain bg-slate-950/80 p-1.5'
                            }`}
                        />
                      )}
                      <div>
                        <h3
                          id="project-modal-title"
                          className="text-3xl md:text-4xl font-bold text-white mb-1"
                        >
                          {selectedProject.title}
                        </h3>
                        <p className="text-base md:text-lg text-purple-300/90 font-medium">
                          {selectedProject.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {selectedProject.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="p-4 rounded-2xl bg-white/5 border border-white/10"
                      >
                        <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">
                          {item.label}
                        </p>
                        <p className="text-sm md:text-base font-semibold text-white">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Modal Tabs */}
                  <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
                    {[
                      { id: 'overview' as const, label: 'Overview & Challenges', icon: Lightbulb },
                      {
                        id: 'features' as const,
                        label: `Key Features (${selectedProject.features.length})`,
                        icon: CheckCircle2,
                      },
                      { id: 'architecture' as const, label: 'Tech Stack', icon: Cpu },
                      ...(selectedProject.videos && selectedProject.videos.length > 0
                        ? [
                          {
                            id: 'video' as const,
                            label:
                              selectedProject.videos.length > 1
                                ? `Demo Videos (${selectedProject.videos.length})`
                                : 'Promo Video',
                            icon: PlayCircle,
                          },
                        ]
                        : []),
                      ...(parseGithubRepo(selectedProject.githubUrl)
                        ? [
                          {
                            id: 'commits' as const,
                            label: 'GitHub Commits',
                            icon: GitCommitHorizontal,
                          },
                        ]
                        : []),
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.id;

                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${isActive
                              ? 'bg-white/15 text-white border border-white/20'
                              : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                            }`}
                        >
                          <Icon className="w-4 h-4" />
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Tab Panels */}
                  {activeTab === 'overview' && (
                    <div className="space-y-6">
                      {/* Problem & Solution */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-5 rounded-2xl bg-rose-500/5 border border-rose-500/20">
                          <div className="flex items-center gap-2 text-rose-300 font-semibold text-sm uppercase tracking-wider mb-2.5">
                            <AlertTriangle className="w-4 h-4" />
                            The Problem
                          </div>
                          <p className="text-sm text-gray-300 leading-relaxed">
                            {selectedProject.overview.problem}
                          </p>
                        </div>

                        <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
                          <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm uppercase tracking-wider mb-2.5">
                            <Sparkles className="w-4 h-4" />
                            The Solution
                          </div>
                          <p className="text-sm text-gray-300 leading-relaxed">
                            {selectedProject.overview.solution}
                          </p>
                        </div>
                      </div>

                      {/* Technical Challenges */}
                      <div className="space-y-3">
                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
                          Technical Challenges & Engineering Solutions
                        </h4>
                        <div className="space-y-3">
                          {selectedProject.challenges.map((item, idx) => (
                            <div
                              key={idx}
                              className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2.5"
                            >
                              <p className="text-sm text-white font-medium">
                                <span className="text-amber-400 font-semibold mr-2">
                                  Challenge:
                                </span>
                                {item.challenge}
                              </p>
                              <p className="text-sm text-gray-300 leading-relaxed">
                                <span className="text-cyan-400 font-semibold mr-2">
                                  Approach:
                                </span>
                                {item.solution}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'features' && (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {selectedProject.features.map((feature) => (
                        <div
                          key={feature.title}
                          className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                        >
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                            <div>
                              <h4 className="text-base font-semibold text-white mb-1.5">
                                {feature.title}
                              </h4>
                              <p className="text-sm text-gray-400 leading-relaxed">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'architecture' && (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {selectedProject.techStack.map((group) => (
                        <div
                          key={group.category}
                          className="p-5 rounded-2xl bg-white/5 border border-white/10"
                        >
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-purple-300 mb-3">
                            {group.category}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {group.items.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1.5 bg-slate-800/90 border border-slate-700 rounded-lg text-sm text-gray-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'video' &&
                    selectedProject.videos &&
                    selectedProject.videos.length > 0 && (() => {
                      const activeVideo =
                        selectedProject.videos[activeVideoIndex] ?? selectedProject.videos[0];
                      return (
                        <div className="space-y-4">
                          {selectedProject.videos.length > 1 && (
                            <div className="flex flex-wrap gap-2">
                              {selectedProject.videos.map((clip, idx) => (
                                <button
                                  key={clip.src}
                                  type="button"
                                  onClick={() => setActiveVideoIndex(idx)}
                                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all border cursor-pointer ${idx === activeVideoIndex
                                      ? `bg-gradient-to-r ${selectedProject.gradient} text-white border-transparent shadow-md`
                                      : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:text-white'
                                    }`}
                                >
                                  <PlayCircle className="w-4 h-4 shrink-0" />
                                  <span>{clip.title}</span>
                                </button>
                              ))}
                            </div>
                          )}

                          <div className="relative rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
                            <video
                              key={activeVideo.src}
                              src={activeVideo.src}
                              controls
                              playsInline
                              preload="metadata"
                              className="w-full max-h-[460px] object-contain bg-black"
                            />
                          </div>

                          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                            <h4 className="text-sm font-semibold text-white">
                              {activeVideo.title}
                            </h4>
                            {activeVideo.caption && (
                              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                                {activeVideo.caption}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })()}

                  {activeTab === 'commits' && (
                    <div className="space-y-5">
                      {repoLoading ? (
                        <div className="space-y-3">
                          <div className="h-14 rounded-2xl bg-white/5 animate-pulse" />
                          <div className="h-16 rounded-2xl bg-white/5 animate-pulse" />
                          <div className="h-16 rounded-2xl bg-white/5 animate-pulse" />
                        </div>
                      ) : repoActivity?.status === 'public' ? (
                        <>
                          {/* Repo Stats Row */}
                          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-300">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                              <GitBranch className="w-3.5 h-3.5 text-cyan-400" />
                              {repoActivity.defaultBranch}
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                              <Star className="w-3.5 h-3.5 text-amber-400" />
                              {repoActivity.stars} Stars
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                              <GitFork className="w-3.5 h-3.5 text-purple-400" />
                              {repoActivity.forks} Forks
                            </span>
                            {repoActivity.pushedAt && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                                Updated {formatRelativeTime(repoActivity.pushedAt)}
                              </span>
                            )}
                          </div>

                          {/* Language Breakdown Bar */}
                          {repoActivity.languages && repoActivity.languages.length > 0 && (
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                              <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-800">
                                {repoActivity.languages.map((lang) => (
                                  <div
                                    key={lang.name}
                                    style={{
                                      width: `${lang.percent}%`,
                                      backgroundColor: lang.color,
                                    }}
                                    title={`${lang.name}: ${lang.percent}%`}
                                  />
                                ))}
                              </div>
                              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-300">
                                {repoActivity.languages.map((lang) => (
                                  <span key={lang.name} className="inline-flex items-center gap-1.5">
                                    <span
                                      className="w-2.5 h-2.5 rounded-full"
                                      style={{ backgroundColor: lang.color }}
                                    />
                                    <span className="font-medium text-white">{lang.name}</span>
                                    <span className="text-gray-400">{lang.percent}%</span>
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Latest Commits List */}
                          <div className="space-y-2.5">
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                              Latest Commits
                            </h4>
                            {repoActivity.commits && repoActivity.commits.length > 0 ? (
                              repoActivity.commits.map((commit) => (
                                <a
                                  key={commit.sha}
                                  href={commit.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group flex items-start justify-between gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-400/40 hover:bg-white/[0.08] transition-all"
                                >
                                  <div className="min-w-0 space-y-1">
                                    <p className="text-sm font-medium text-gray-100 group-hover:text-white leading-snug">
                                      {commit.message}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400">
                                      <code className="px-1.5 py-0.5 rounded bg-slate-950/70 text-cyan-300 font-mono text-[11px]">
                                        {commit.shortSha}
                                      </code>
                                      <span>by {commit.author}</span>
                                      <span>·</span>
                                      <span>{formatRelativeTime(commit.date)}</span>
                                    </div>
                                  </div>
                                  <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-cyan-300 shrink-0 mt-0.5 transition-colors" />
                                </a>
                              ))
                            ) : (
                              <p className="text-sm text-gray-400">No commits found.</p>
                            )}
                          </div>
                        </>
                      ) : repoActivity?.status === 'private' ? (
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center space-y-3">
                          <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-500/30 text-purple-300 flex items-center justify-center mx-auto">
                            <Lock className="w-5 h-5" />
                          </div>
                          <h4 className="text-base font-semibold text-white">
                            Private Repository ({repoActivity.fullName})
                          </h4>
                          <p className="text-sm text-gray-400 max-w-md mx-auto">
                            Live commit history is hidden by GitHub while this repository is private.
                            Source walkthroughs are available upon request.
                          </p>
                        </div>
                      ) : (
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center space-y-2">
                          <p className="text-sm text-gray-300">
                            {repoActivity?.status === 'rate-limited'
                              ? 'GitHub API rate limit reached for this session.'
                              : 'Unable to load live repository commits right now.'}
                          </p>
                          {selectedProject.githubUrl && (
                            <a
                              href={selectedProject.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
                            >
                              View repository directly on GitHub
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="p-5 md:px-8 border-t border-white/10 bg-slate-950/60 flex flex-col sm:flex-row gap-3 shrink-0">
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r ${selectedProject.gradient} text-white rounded-xl font-semibold hover:opacity-90 transition-opacity flex-1`}
                  >
                    <Globe className="w-5 h-5" />
                    Visit Live Demo
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <div className="flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-gray-400 rounded-xl font-medium flex-1 cursor-not-allowed">
                    <Clock className="w-4 h-4" />
                    Live Demo Coming Soon
                  </div>
                )}

                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-800 border border-slate-700 text-white rounded-xl font-semibold hover:bg-slate-700 transition-colors flex-1"
                  >
                    <Github className="w-5 h-5" />
                    View Source Code
                  </a>
                ) : (
                  <div className="flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-gray-400 rounded-xl font-medium flex-1 cursor-not-allowed">
                    <Lock className="w-4 h-4" />
                    Repository Private / On Request
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
