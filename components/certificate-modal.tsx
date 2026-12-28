"use client";

import { useEffect } from "react";
import type { Certificate } from "@/lib/data";

export function CertificateModal({ 
  certificate, 
  onClose 
}: { 
  certificate: Certificate; 
  onClose: () => void;
}) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";
    
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [onClose]);

  return (
    <div className="certificate-modal-overlay" onClick={onClose}>
      <div className="certificate-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button className="certificate-modal-close" onClick={onClose} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5L5 15M5 5l10 10" />
          </svg>
        </button>

        {/* Certificate Preview - Full PDF viewer */}
        <div className="certificate-modal-preview">
          <iframe
            src={`${certificate.file}#toolbar=0&navpanes=0&scrollbar=0`}
            className="certificate-modal-iframe"
            title={certificate.title}
          />
        </div>

        {/* Footer with minimal info and action button */}
        <div className="certificate-modal-footer">
          <div className="certificate-modal-info">
            <h2 className="certificate-modal-title">{certificate.title}</h2>
            <div className="certificate-modal-meta">
              <span>{certificate.by}</span>
              <span>•</span>
              <span>{certificate.date}</span>
            </div>
          </div>

          <a 
            href={certificate.file} 
            target="_blank" 
            rel="noreferrer" 
            className="certificate-modal-btn"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 11v3h12v-3M8 2v9M5 8l3 3 3-3" />
            </svg>
            View PDF
          </a>
        </div>
      </div>
    </div>
  );
}
