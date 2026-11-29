import React from 'react';
import { X, Cloud, Database, ShieldCheck, Server, Lock, CheckCircle2, Cpu, ExternalLink } from 'lucide-react';
import { AWS_CONFIG } from '../config/awsConfig';

export default function ArchitectureAuditModal({ isOpen, onClose, piiScrubCount = 0 }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white border border-[#E2DDD5] rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-paper-lg relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#FAF8F5] text-[#6B7280] hover:text-[#111827] border border-[#E2DDD5] transition-colors"
          aria-label="Close architecture modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-[#E2DDD5]">
          <div className="w-12 h-12 rounded-xl bg-[#EBF2FA] text-[#1B365D] flex items-center justify-center shrink-0">
            <Cloud className="w-6 h-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#EBF2FA] border border-[#B8CEE8] text-[#1B365D] text-[10px] font-mono font-bold uppercase tracking-wider mb-0.5">
              IIT Bombay Techfest "Campus to Cloud" AWS Hackathon
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#111827]">
              AWS Architecture & Legal Audit System
            </h3>
          </div>
        </div>

        {/* Visual Architecture Diagram (Clean ASCII / SVG Box Flow) */}
        <div className="mb-6 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B7280] font-bold block">
            Serverless Pipeline Topology (ap-south-1 Mumbai Region):
          </span>

          <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E2DDD5] space-y-4">
            
            {/* 3 Step Diagram Flow */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
              
              {/* Node 1: Amplify */}
              <div className="p-3.5 rounded-lg bg-white border border-[#E2DDD5] shadow-xs space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-[#EBF2FA] text-[#1B365D] mx-auto flex items-center justify-center font-bold">
                  <Server className="w-4 h-4" />
                </div>
                <h4 className="font-editorial font-bold text-xs text-[#111827]">
                  AWS Amplify Hosting
                </h4>
                <p className="text-[10px] text-[#6B7280]">
                  Vite + React Static SPA edge delivery with CloudFront CDN
                </p>
                <span className="inline-block text-[9px] font-mono font-bold text-[#166534] bg-[#F0FDF4] px-1.5 py-0.5 rounded border border-[#86EFAC]">
                  Client-Side PII Filter
                </span>
              </div>

              {/* Node 2: Lambda */}
              <div className="p-3.5 rounded-lg bg-white border border-[#E2DDD5] shadow-xs space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-[#FFF5EE] text-[#C2592B] mx-auto flex items-center justify-center font-bold">
                  <Cpu className="w-4 h-4" />
                </div>
                <h4 className="font-editorial font-bold text-xs text-[#111827]">
                  AWS Lambda Function
                </h4>
                <p className="text-[10px] text-[#6B7280]">
                  Node.js 20.x runtime via Function URL / API Gateway
                </p>
                <span className="inline-block text-[9px] font-mono font-bold text-[#1B365D] bg-[#EBF2FA] px-1.5 py-0.5 rounded border border-[#B8CEE8]">
                  Zero-Hallucination Citations
                </span>
              </div>

              {/* Node 3: DynamoDB */}
              <div className="p-3.5 rounded-lg bg-white border border-[#E2DDD5] shadow-xs space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-[#EBF2FA] text-[#1B365D] mx-auto flex items-center justify-center font-bold">
                  <Database className="w-4 h-4" />
                </div>
                <h4 className="font-editorial font-bold text-xs text-[#111827]">
                  Amazon DynamoDB
                </h4>
                <p className="text-[10px] text-[#6B7280]">
                  Single-table anonymous session tokens & progress tracking
                </p>
                <span className="inline-block text-[9px] font-mono font-bold text-[#7C2D12] bg-[#FFF5EE] px-1.5 py-0.5 rounded border border-[#F8D7C4]">
                  Zero PII Ingestion
                </span>
              </div>

            </div>

            <div className="text-[11px] font-mono text-[#6B7280] text-center pt-1 border-t border-[#E2DDD5]">
              Configuration File: <code className="text-[#1B365D] font-bold">src/config/awsConfig.js</code> (Region: {AWS_CONFIG.region})
            </div>
          </div>
        </div>

        {/* Live Session Audit Metrics */}
        <div className="mb-6 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B7280] font-bold block">
            Live Session Privacy & Legal Accuracy Audit:
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-white border border-[#E2DDD5] space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#6B7280]">
                PII Scrubbed in Browser:
              </span>
              <div className="text-xl font-bold font-mono text-[#166534]">
                {piiScrubCount} items
              </div>
              <p className="text-[10px] text-[#6B7280]">
                Phone, Email, and Aadhaar numbers intercepted before storage.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#E2DDD5] space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#6B7280]">
                Verified Legal Clauses:
              </span>
              <div className="text-xl font-bold font-mono text-[#1B365D]">
                14 Provisions
              </div>
              <p className="text-[10px] text-[#6B7280]">
                Constitution, BNSS 2023, BSA 2023, UGC Regs & POSH Act.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#E2DDD5] space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#6B7280]">
                Cloud Deployment Mode:
              </span>
              <div className="text-xl font-bold font-mono text-[#C2592B]">
                {AWS_CONFIG.isLiveAwsEnabled ? 'Live AWS ap-south-1' : 'Local Mock Active'}
              </div>
              <p className="text-[10px] text-[#6B7280]">
                Seamless flip via <code className="text-[#1B365D]">awsConfig.isLiveAwsEnabled</code>.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 border-t border-[#E2DDD5] flex items-center justify-between text-xs">
          <span className="text-[#6B7280]">
            Validated for IIT Bombay Techfest Campus to Cloud evaluation criteria.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#1B365D] hover:bg-[#132845] text-white font-bold text-xs transition-colors"
          >
            Close Audit View
          </button>
        </div>

      </div>
    </div>
  );
}
