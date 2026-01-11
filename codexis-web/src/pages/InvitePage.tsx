import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '@/api/axios-instance';
import { useAuth } from '@/hooks/useAuth';

type ProjectType = 'CODE' | 'WEB';

const InvitePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const { accessToken: token } = useAuth();
  const [projectType, setProjectType] = useState<ProjectType | null>(null);

  useEffect(() => {
    const acceptInvite = async () => {
      try {
        const res = await api.post(
          `/invite/${id}`,
          {},
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const type = res.data?.type as ProjectType;
        setProjectType(type);
        setStatus('success');
        setTimeout(() => {
          if (type === 'WEB') {
            navigate(`/web/${id}`);
          } else {
            navigate(`/code/${id}`);
          }
        }, 2000);
      } catch {
        setStatus('error');
      }
    };
    if (id) acceptInvite();
  }, [id, navigate, token]);

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <motion.div
            className="flex flex-col items-center text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-xl font-medium">Joining project...</p>
          </motion.div>
        );
      case 'success':
        return (
          <motion.div
            className="flex flex-col items-center text-green-400"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-4xl mb-2">🎉</span>
            <p className="text-2xl font-semibold">Joined Successfully!</p>
            {projectType && (
              <p className="text-white mt-1 text-sm">
                Redirecting to {projectType === 'WEB' ? 'Web Editor' : 'Code Editor'}...
              </p>
            )}
          </motion.div>
        );
      case 'error':
        return (
          <motion.div
            className="flex flex-col items-center text-red-500"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <span className="text-4xl mb-2">❌</span>
            <p className="text-xl font-semibold">Failed to join project.</p>
            <p className="text-white mt-1 text-sm">Please try again later.</p>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0e0e] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-[#1a1a1a] backdrop-blur-md border border-gray-700 rounded-lg shadow-lg p-8 w-full max-w-md text-center"
      >
        {renderContent()}
      </motion.div>
    </div>
  );
};

export default InvitePage;
