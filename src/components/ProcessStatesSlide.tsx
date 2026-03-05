import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle, PauseCircle, Loader2 } from 'lucide-react';

const states = [
    { id: 'new', label: 'New', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 shadow-emerald-500/20', icon: CheckCircle },
    { id: 'ready', label: 'Ready', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30 shadow-blue-500/20', icon: Loader2 },
    { id: 'running', label: 'Running', color: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30 shadow-indigo-500/20', icon: Play },
    { id: 'waiting', label: 'Waiting', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30 shadow-amber-500/20', icon: PauseCircle },
    { id: 'terminated', label: 'Terminated', color: 'bg-rose-500/20 text-rose-400 border-rose-500/30 shadow-rose-500/20', icon: CheckCircle },
];

export default function ProcessStatesSlide() {
    const containerVariants: any = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.4 }
        }
    };

    const itemVariants: any = {
        hidden: { scale: 0.8, opacity: 0, y: 20 },
        show: { scale: 1, opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
    };

    return (
        <div className="flex flex-col items-center justify-center w-full h-full pb-20">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-bold mb-24 text-slate-100 tracking-[0.2em] uppercase origin-center"
            >
                Process States Pipeline
            </motion.h2>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="flex items-center justify-center flex-wrap max-w-7xl w-full"
            >
                {states.map((state, index) => {
                    const Icon = state.icon;
                    return (
                        <div key={state.id} className="flex items-center m-2 md:m-0">
                            <motion.div variants={itemVariants} className="relative group">
                                <div className={`flex flex-col items-center justify-center w-40 h-40 md:w-48 md:h-48 rounded-3xl border backdrop-blur-md shadow-2xl transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-2 ${state.color}`}>
                                    <Icon className="w-12 h-12 md:w-16 md:h-16 mb-4 opacity-80" />
                                    <span className="font-semibold text-xl tracking-wide">{state.label}</span>
                                </div>
                            </motion.div>

                            {index < states.length - 1 && (
                                <motion.div
                                    initial={{ width: 0, opacity: 0 }}
                                    animate={{ width: 40, opacity: 1 }}
                                    transition={{ delay: 0.5 + (index * 0.4), duration: 0.5 }}
                                    className="mx-2 md:mx-6 text-slate-500 overflow-hidden hidden md:block"
                                >
                                    <ArrowRight className="w-10 h-10" />
                                </motion.div>
                            )}
                        </div>
                    );
                })}
            </motion.div>
        </div>
    );
}
