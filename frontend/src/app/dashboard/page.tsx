'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/axios';
import { Plus, Filter, MoreVertical, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { DeployRequestModal } from '@/components/DeployRequestModal';

interface DeployRequest {
  id: number;
  repoOwner: string;
  repoName: string;
  prId: string;
  statusCd: number;
  reqTitle: string;
  createTimestamp: string;
}

export default function DashboardPage() {
  const [requests, setRequests] = useState<DeployRequest[]>([
    // Mock initial state for previewing before DB is connected
    {
      id: 1,
      repoOwner: 'org-frontend',
      repoName: 'pdam-ui',
      prId: '102',
      statusCd: 1,
      reqTitle: 'Fix login button alignment',
      createTimestamp: new Date().toISOString(),
    },
    {
      id: 2,
      repoOwner: 'org-backend',
      repoName: 'pdam-api',
      prId: '45',
      statusCd: 5,
      reqTitle: 'Add deploy request endpoints',
      createTimestamp: new Date(Date.now() - 86400000).toISOString(),
    }
  ]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Attempt to fetch from API, fallback to mock if fails
    api.get<DeployRequest[]>('/deploy-requests')
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setRequests(res.data);
        }
      })
      .catch((err) => {
        console.warn('Using mock data since API is unreachable:', err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const getStatusBadge = (code: number) => {
    switch (code) {
      case 1:
        return <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"><Clock className="w-3 h-3"/> <span>요청 접수</span></span>;
      case 2:
        return <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"><Clock className="w-3 h-3"/> <span>결재 중</span></span>;
      case 5:
        return <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"><CheckCircle2 className="w-3 h-3"/> <span>승인 완료</span></span>;
      default:
        return <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300"><XCircle className="w-3 h-3"/> <span>알 수 없음</span></span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Deploy Requests</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage and track your application deployments across environments.</p>
        </div>
        
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button className="flex items-center space-x-2 px-4 py-2 bg-surface border border-border rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex flex-1 sm:flex-none justify-center items-center space-x-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors shadow-sm shadow-primary/20"
          >
            <Plus className="w-4 h-4" />
            <span>New Request</span>
          </button>
        </div>
      </div>

      <div className="bg-surface rounded-2xl shadow-sm border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Request / PR</th>
                <th className="px-6 py-4">Repository</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Created At</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="font-medium text-foreground">{req.reqTitle || `Deployment #${req.id}`}</div>
                    <div className="text-xs text-slate-500 mt-1">PR #{req.prId}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold border border-border">
                        {req.repoOwner.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-slate-600 dark:text-slate-300">{req.repoOwner}/{req.repoName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(req.statusCd)}
                  </td>
                  <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                    {new Date(req.createTimestamp).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-foreground transition-colors p-1 rounded-md opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {requests.length === 0 && !loading && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                     No deployment requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {isModalOpen && <DeployRequestModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}
