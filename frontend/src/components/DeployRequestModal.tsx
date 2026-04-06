'use client';

import React, { useState, useEffect } from 'react';
import { X, Loader2, GitPullRequest } from 'lucide-react';
import api from '@/lib/axios';

interface ModalProps {
  onClose: () => void;
}

export function DeployRequestModal({ onClose }: ModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    repoOwner: '',
    repoName: '',
    prId: '',
    jobCd: '1',
    reqTitle: '',
    reqComments: '',
  });

  // Simple blur animation on mount
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/deploy-requests', {
        ...formData,
        prId: parseInt(formData.prId),
        jobCd: parseInt(formData.jobCd),
        reqId: "user", // To be fetched from stored context mapping
      });
      onClose();
    } catch (err) {
      console.error(err);
      // Fallback for demo mock mode
      setTimeout(() => onClose(), 500); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${isMounted ? 'bg-slate-900/40 backdrop-blur-sm opacity-100' : 'bg-transparent opacity-0'}`}>
      <div 
        className={`bg-surface w-full max-w-lg rounded-2xl shadow-2xl border border-border overflow-hidden transition-all duration-300 transform ${isMounted ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-4 opacity-0'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-slate-50/50 dark:bg-slate-800/10">
          <div className="flex items-center space-x-2">
            <div className="bg-primary/10 p-1.5 rounded-lg text-primary">
              <GitPullRequest className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">New Deploy Request</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Owner</label>
                <input required name="repoOwner" value={formData.repoOwner} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-border rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm" placeholder="org-name" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Repository</label>
                <input required name="repoName" value={formData.repoName} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-border rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm" placeholder="repo-name" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">PR Number</label>
                <input required type="number" name="prId" value={formData.prId} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-border rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm" placeholder="e.g. 42" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Job Type</label>
                <select name="jobCd" value={formData.jobCd} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-border rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm">
                  <option value="1">Normal (Standard)</option>
                  <option value="2">Hotfix (Urgent)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Title</label>
              <input required name="reqTitle" value={formData.reqTitle} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-border rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm" placeholder="Brief description of deployment" />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Review Comments</label>
              <textarea name="reqComments" value={formData.reqComments} onChange={handleChange} rows={3} className="w-full bg-slate-50 dark:bg-slate-900 border border-border rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm resize-none" placeholder="Optional comments for the approver" />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Cancel
            </button>
            <button disabled={loading} type="submit" className="flex items-center justify-center space-x-2 px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-medium transition-all shadow-sm shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Submit Request</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
