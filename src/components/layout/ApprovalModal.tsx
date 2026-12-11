'use client';
import { useSecurityStore } from '@/store/useSecurityStore';

export const ApprovalModal = ({ onApprove, onReject }: { onApprove: () => void, onReject: () => void }) => {
  const { isLocked } = useSecurityStore();
  if (!isLocked) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-slate-900 p-8 rounded-lg border border-cyan-500 max-w-md w-full">
        <h2 className="text-xl font-bold text-red-500 mb-4">SECURITY ALERT: Sensitive Action</h2>
        <p className="text-slate-300 mb-6">AI Agent is requesting permission to execute a high-risk operation. Approve?</p>
        <div className="flex gap-4">
          <button onClick={onReject} className="flex-1 bg-slate-700 p-2 rounded">Reject</button>
          <button onClick={onApprove} className="flex-1 bg-cyan-600 p-2 rounded">Approve</button>
        </div>
      </div>
    </div>
  );
};
