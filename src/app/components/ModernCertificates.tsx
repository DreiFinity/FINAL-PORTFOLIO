import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  BadgeCheck,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  certificatesAndAwards,
  type CertificateItem,
} from '../data/certificates';

export function ModernCertificates() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCert(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certificates" className="relative py-28 overflow-hidden bg-transparent">
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-rose-500 rounded-full filter blur-3xl opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-sm font-semibold mb-4"
          >
            <Award className="w-4 h-4" />
            Credentials &amp; Recognition
          </motion.span>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-400 to-cyan-400">
              Certificates &amp; Awards
            </span>
          </h2>

          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Verified technical assessments and training certifications—preview any credential or
            download the official certificate directly.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {certificatesAndAwards.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group relative h-full"
            >
              <div className="relative h-full flex flex-col bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-white/25 transition-all duration-300 shadow-lg">
                {/* Visual Preview Banner */}
                <div
                  onClick={() => setSelectedCert(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCert(cert);
                    }
                  }}
                  className="relative h-60 overflow-hidden shrink-0 cursor-pointer bg-slate-950"
                >
                  {cert.fileType === 'image' ? (
                    <div className="w-full h-full bg-white flex items-center justify-center p-2">
                      <img
                        src={cert.fileUrl}
                        alt={cert.title}
                        className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="relative w-full h-full bg-gradient-to-br from-[#1b0f16] via-[#131729] to-[#0b1324] flex flex-col items-center justify-center p-6 text-center">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.22),transparent_68%)]"></div>
                      <div className="relative z-10 space-y-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          OFFICIAL IITP ASSESSMENT
                        </div>
                        <div className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                          <span className="text-rose-500">TOPCIT</span>{' '}
                          <span className="font-light text-gray-200">CERTIFICATE</span>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                          <span className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold text-white">
                            {cert.badge}
                          </span>
                          {cert.credentialId && (
                            <span className="px-3 py-1 rounded-lg bg-slate-950/70 border border-white/10 text-xs font-mono text-cyan-300">
                              No. {cert.credentialId}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Top-left Format Pill */}
                  <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 bg-slate-950/80 backdrop-blur-md border border-white/15 rounded-full text-xs font-medium text-white">
                    {cert.fileType === 'pdf' ? (
                      <FileText className="w-3.5 h-3.5 text-rose-400" />
                    ) : (
                      <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                    )}
                    {cert.fileType.toUpperCase()}
                  </div>

                  {/* Top-right Category Pill */}
                  <div
                    className={`absolute top-4 right-4 z-20 px-3 py-1 bg-gradient-to-r ${cert.gradient} rounded-full text-white text-xs font-semibold shadow-md`}
                  >
                    {cert.category}
                  </div>

                  {/* Hover Preview Overlay */}
                  <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 border border-white/25 rounded-full text-white text-sm font-semibold backdrop-blur-md">
                      <Eye className="w-4 h-4" />
                      Preview Official Certificate
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 md:p-7 flex flex-col flex-1">
                  {/* Meta Row */}
                  <div className="flex flex-wrap items-center gap-2.5 mb-3 text-xs text-gray-300">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {cert.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-medium">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      {cert.badge}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs md:text-sm font-medium text-cyan-300/90 mb-3">
                    {cert.issuer}
                    {cert.supportedBy ? ` · ${cert.supportedBy}` : ''}
                  </p>

                  <p className="text-sm text-gray-400 leading-relaxed mb-5">
                    {cert.summary}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 gap-2.5 mb-5">
                    {cert.highlights.map((metric) => (
                      <div
                        key={metric.label}
                        className="p-3 rounded-xl bg-white/5 border border-white/10"
                      >
                        <p className="text-[11px] uppercase tracking-wider text-gray-400">
                          {metric.label}
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Skill Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-auto pt-4 border-t border-white/10 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm font-medium text-white hover:bg-white/10 transition-colors flex-1 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      Preview
                    </button>

                    <a
                      href={cert.fileUrl}
                      download={cert.downloadName}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r ${cert.gradient} text-sm font-semibold text-white hover:opacity-90 transition-opacity flex-1 shadow-md`}
                    >
                      <Download className="w-4 h-4" />
                      Download {cert.fileType.toUpperCase()}
                    </a>
                  </div>
                </div>

                {/* Bottom Gradient Line */}
                <div
                  className={`h-1 bg-gradient-to-r ${cert.gradient} opacity-70 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-modal-title"
              className="relative w-full max-w-4xl bg-slate-900/95 backdrop-blur-xl border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
            >
              {/* Modal Header */}
              <div className="p-5 md:px-7 border-b border-white/10 flex items-start justify-between gap-4 shrink-0">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${selectedCert.gradient}`}
                    >
                      {selectedCert.category}
                    </span>
                    <span className="text-xs text-gray-400">{selectedCert.date}</span>
                    {selectedCert.credentialId && (
                      <span className="text-xs font-mono text-cyan-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                        ID: {selectedCert.credentialId}
                      </span>
                    )}
                  </div>
                  <h3
                    id="certificate-modal-title"
                    className="text-xl md:text-2xl font-bold text-white"
                  >
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-400 mt-0.5">
                    {selectedCert.issuer}
                    {selectedCert.supportedBy ? ` · ${selectedCert.supportedBy}` : ''}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="p-2 bg-white/5 border border-white/10 text-white rounded-full hover:bg-white/15 transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Document Viewer */}
              <div className="p-5 md:p-7 overflow-y-auto flex-1 space-y-5">
                {selectedCert.fileType === 'pdf' ? (
                  <div className="rounded-2xl overflow-hidden border border-white/15 bg-white shadow-xl">
                    <iframe
                      src={`${selectedCert.fileUrl}#view=FitH`}
                      title={selectedCert.title}
                      className="w-full h-[520px] md:h-[580px] border-0"
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl overflow-hidden border border-white/15 bg-white p-2 shadow-xl flex items-center justify-center">
                    <img
                      src={selectedCert.fileUrl}
                      alt={selectedCert.title}
                      className="w-full max-h-[560px] object-contain"
                    />
                  </div>
                )}

                {/* Highlights Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {selectedCert.highlights.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-3.5 rounded-xl bg-white/5 border border-white/10"
                    >
                      <p className="text-[11px] uppercase tracking-wider text-gray-400">
                        {metric.label}
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">{metric.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-5 md:px-7 border-t border-white/10 bg-slate-950/60 flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href={selectedCert.fileUrl}
                  download={selectedCert.downloadName}
                  className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${selectedCert.gradient} text-white font-semibold hover:opacity-90 transition-opacity flex-1`}
                >
                  <Download className="w-5 h-5" />
                  Download Official {selectedCert.fileType.toUpperCase()}
                </a>

                <a
                  href={selectedCert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white font-semibold hover:bg-slate-700 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Full File
                </a>

                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/15 text-gray-200 font-medium hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    {selectedCert.verifyLabel ?? 'Verify'}
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
