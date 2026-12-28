"use client";

import { useEffect, useState } from "react";
import { X, Download, FileText } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Alexander_Alconcel_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleView = () => {
    window.open("/resume.pdf", "_blank");
  };

  return (
    <div className="resume-modal-overlay" onClick={onClose}>
      <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-header">
          <h2 className="resume-modal-title">Resume / CV</h2>
          <button
            type="button"
            className="resume-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="resume-modal-body">
          <div className="resume-preview">
            <div className="resume-preview-icon">
              <FileText size={48} strokeWidth={1.5} />
            </div>
            <h3 className="resume-preview-name">Alexander Alconcel</h3>
            <p className="resume-preview-role">Full Stack Developer</p>
          </div>

          <div className="resume-description">
            <p>
              My resume showcases my education, technical skills, project experience, and certifications in web development and information technology.
            </p>
            <p>
              It includes details about my work with modern frameworks like Laravel, Next.js, and my expertise in full-stack development.
            </p>
          </div>

          <div className="resume-actions">
            <button
              type="button"
              className="resume-btn resume-btn-primary"
              onClick={handleView}
            >
              <FileText size={18} />
              View PDF
            </button>
            <button
              type="button"
              className="resume-btn resume-btn-secondary"
              onClick={handleDownload}
            >
              <Download size={18} />
              Download CV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
