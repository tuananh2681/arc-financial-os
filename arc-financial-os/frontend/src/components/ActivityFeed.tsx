"use client";

import { useOSStore } from '@/store';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, PlusCircle, Droplets } from 'lucide-react';

const icons = {
  DEPOSIT: <ArrowDownRight className="text-green-400" size={16} />,
  WITHDRAW: <ArrowUpRight className="text-red-400" size={16} />,
  DEPLOY_TOKEN: <PlusCircle className="text-arc-primary" size={16} />,
  FAUCET: <Droplets className="text-blue-400" size={16} />
};

export function ActivityFeed() {
  const activities = useOSStore((state) => state.activities);

  return (
    <div className="glass-panel p-6 h-full min-h-[400px]">
      <h3 className="text-lg font-semibold mb-4 text-white">Live Activity</h3>
      <div className="space-y-3">
        <AnimatePresence>
          {activities.length === 0 ? (
            <motion.p 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-sm text-gray-500"
            >
              No recent activity. Start exploring the OS!
            </motion.p>
          ) : (
            activities.map((activity) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10"
              >
                <div className="mt-0.5 bg-black/40 p-1.5 rounded-md">
                  {icons[activity.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-200">{activity.description}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(activity.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
