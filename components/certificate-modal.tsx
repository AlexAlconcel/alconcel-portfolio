"use client";

import { useEffect } from "react";
import { NavIcons } from "./icons";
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

        {/* Certificate Preview */}
        <div className="certificate-modal-preview">
          <iframe
            src={certificate.file}
            className="certificate-modal-iframe"
            title={certificate.title}
          />
        </div>

        {/* Certificate Details */}
        <div className="certificate-modal-content">
          <h2 className="certificate-modal-title">{certificate.title}</h2>
          <p className="certificate-modal-issuer">{certificate.by}</p>
          <p className="certificate-modal-description">{certificate.description}</p>
          
          <div className="certificate-modal-meta">
            <span className="certificate-modal-note">{certificate.note}</span>
            <span className="certificate-modal-date">{certificate.date}</span>
          </div>

          {/* Action Button */}
          <a 
            href={certificate.file} 
            target="_blank" 
            rel="noreferrer" 
            className="certificate-modal-btn"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 9v5H2V9M11 4L8 1 5 4M8 1v9" />
            </svg>
            View PDF
          </a>
        </div>
      </div>
    </div>
  );
}
