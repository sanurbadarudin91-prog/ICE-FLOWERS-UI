'use client';
import { useState, useEffect } from 'react';
import { Sidebar } from "@/components/layout/Sidebar";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { ApprovalModal } from "@/components/layout/ApprovalModal";
import { useSecurityStore } from "@/store/useSecurityStore";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const { toggleLock } = useSecurityStore();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen />}
      <ApprovalModal onApprove={toggleLock} onReject={() => console.log('Rejected')} />
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </>
  );
}
