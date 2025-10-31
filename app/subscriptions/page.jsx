"use client";
import { Crown, DollarSign, Gem } from 'lucide-react';
import { motion } from 'framer-motion';

const plans = [
  { name: 'Free', price: '$0', features: ['Basic Resume', 'Basic Planner', 'Community Support'], icon: Crown, color: 'from-gray-100 to-blue-100', btn: 'border-blue-600 text-blue-600', highlight: false },
  { name: 'Pro', price: '$12/mo', features: ['All Free Tier', 'Unlimited Data', 'PDF Export', 'Priority Support'], icon: DollarSign, color: 'from-yellow-100 to-yellow-200', btn: 'bg-yellow-500 text-white', highlight: true },
  { name: 'Enterprise', price: 'Custom', features: ['All Pro Tier', 'Advanced Insights', 'Onboarding Help'], icon: Gem, color: 'from-purple-100 to-blue-100', btn: 'bg-blue-800 text-white', highlight: false },
];

export default function SubscriptionPage() {
  return (
    <div className="max-w-5xl mx-auto px-4">
      <h1 className="text-3xl font-bold mb-10 text-blue-900">Subscription Plans</h1>
      <motion.div className="grid md:grid-cols-3 gap-8" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
        {plans.map((plan,i) => (
          <div key={i} className={`rounded-xl shadow-xl overflow-hidden bg-gradient-to-br ${plan.color} relative ${plan.highlight ? 'ring-4 ring-yellow-300 scale-105 z-10' : ''}`}>
            <div className="p-8 flex flex-col items-center">
              <plan.icon className="w-10 h-10 mb-3" />
              <div className="text-2xl font-bold mb-1">{plan.name}</div>
              <div className="text-3xl font-extrabold mb-6">{plan.price}</div>
              <ul className="mb-7 space-y-2">
                {plan.features.map(f=>(<li key={f} className="text-gray-800 flex items-center gap-2"><span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>{f}</li>))}
              </ul>
              <button className={`py-2 px-6 rounded-lg font-semibold text-lg shadow-lg hover:scale-105 hover:brightness-110 transition ${plan.btn}`}>{plan.highlight ? 'Start Pro' : 'Get Started'}</button>
            </div>
            {plan.highlight && <span className="absolute -top-4 right-6 bg-yellow-400 text-yellow-900 px-2 py-1 text-xs rounded-full font-bold shadow animate-pulse">Popular</span>}
          </div>
        ))}
      </motion.div>
      <div className="mt-12 text-center text-gray-500">* Upgrade, downgrade, or cancel anytime. Contact us for enterprise custom quotes!</div>
    </div>
  );
}



