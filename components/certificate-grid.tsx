"use client";

import { useState } from "react";
import { CertificateModal } from "./certificate-modal";
import type { Certificate } from "@/lib/data";

export function CertificateGrid({ certificates }: { certificates: Certificate[] }) {
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  return (
    <>
      <div className="certificate-grid">
        {certificates.map((cert) => (
          <button
            key={cert.file}
            className="certificate-card"
            onClick={() => setSelectedCertificate(cert)}
          >
            <div className="certificate-thumbnail">
              <iframe
                src={cert.thumbnail}
                className="certificate-thumbnail-iframe"
                title={cert.title}
              />
              <div className="certificate-overlay">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 8h8M12 12h8M12 16h4M8 24h16a2 2 0 002-2V6a2 2 0 00-2-2H8a2 2 0 00-2 2v16a2 2 0 002 2z" />
                </svg>
                <span>View Certificate</span>
              </div>
            </div>
            <div className="certificate-info">
              <h3 className="certificate-title">{cert.title}</h3>
              <p className="certificate-issuer">{cert.by}</p>
              <p className="certificate-date">{cert.date}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Modal */}
      {selectedCertificate && (
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}
    </>
  );
}
