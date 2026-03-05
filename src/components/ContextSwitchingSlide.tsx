import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUp, Cpu, Database, Play, RotateCcw } from 'lucide-react';

export default function ContextSwitchingSlide() {
    const [step, setStep] = useState(0);

    const nextStep = () => {
        if (step < 5) {
            setStep(step + 1);
        }
    };

    const resetState = () => {
        setStep(0);
    };

    return (
        <div className="flex flex-col items-center justify-center w-full h-full gap-16 relative">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-extrabold text-white tracking-[0.2em] uppercase origin-center drop-shadow-md"
            >
                Context Switching
            </motion.h2>

            <div className="flex items-start justify-center gap-12 w-full max-w-5xl mt-8">
                {/* Process P0 */}
                <div className="flex flex-col items-center w-64 gap-8">
                    <div className="px-10 py-5 bg-[#0f172a] text-blue-400 font-extrabold text-2xl rounded-2xl border border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.15)] w-full text-center">
                        Process P0
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 font-medium">
                        <Database className="w-5 h-5" /> PCB0
                    </div>
                    <motion.div
                        animate={{ opacity: step === 0 || step === 1 ? 1 : 0.4 }}
                        className={`w-full h-28 border-2 rounded-2xl flex items-center justify-center font-bold text-lg transition-colors ${step === 0 ? 'bg-blue-900/40 border-blue-500/50 text-blue-200 shadow-lg' : 'bg-transparent border-slate-700/50 text-slate-600'}`}
                    >
                        {step === 0 ? 'Executing' : 'Idle'}
                    </motion.div>
                </div>

                {/* The OS / CPU & Arrows Area */}
                <div className="flex flex-col items-center w-80 relative">
                    <div className="px-10 py-5 bg-slate-800 text-slate-100 font-extrabold text-2xl rounded-2xl w-full flex items-center justify-center gap-3 border border-slate-700 shadow-xl border-t-white/10 z-10">
                        <Cpu className="w-8 h-8 text-slate-300" />
                        OS / CPU
                    </div>

                    <div className="w-full flex h-64 relative mt-4">
                        {/* Sync Save State P0 */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{
                                opacity: step === 1 ? 1 : 0,
                                scale: step === 1 ? 1 : 0.8
                            }}
                            className="absolute left-0 top-4 flex flex-col items-center text-amber-400 justify-center w-32"
                        >
                            <div className="text-sm font-bold text-center leading-tight mb-3">Save State<br />to PCB0</div>
                            <ArrowDown className="w-6 h-6" />
                        </motion.div>

                        {/* Sync Load State P0 */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{
                                opacity: step === 5 ? 1 : 0,
                                scale: step === 5 ? 1 : 0.8
                            }}
                            className="absolute left-0 bottom-4 flex flex-col items-center text-emerald-400 justify-center w-32"
                        >
                            <div className="text-sm font-bold text-center leading-tight mb-3">Load State<br />from PCB0</div>
                            <ArrowUp className="w-6 h-6" />
                        </motion.div>

                        {/* Sync Load State P1 */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{
                                opacity: step === 2 ? 1 : 0,
                                scale: step === 2 ? 1 : 0.8
                            }}
                            className="absolute right-0 bottom-4 flex flex-col items-center text-emerald-400 justify-center w-32"
                        >
                            <div className="text-sm font-bold text-center leading-tight mb-3">Load State<br />from PCB1</div>
                            <ArrowUp className="w-6 h-6" />
                        </motion.div>

                        {/* Sync Save State P1 */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{
                                opacity: step === 4 ? 1 : 0,
                                scale: step === 4 ? 1 : 0.8
                            }}
                            className="absolute right-0 top-4 flex flex-col items-center text-amber-400 justify-center w-32"
                        >
                            <div className="text-sm font-bold text-center leading-tight mb-3">Save State<br />to PCB1</div>
                            <ArrowDown className="w-6 h-6" />
                        </motion.div>
                    </div>
                </div>

                {/* Process P1 */}
                <div className="flex flex-col items-center w-64 gap-8">
                    <div className="px-10 py-5 bg-[#0f172a] text-emerald-400 font-extrabold text-2xl rounded-2xl border border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.15)] w-full text-center">
                        Process P1
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 font-medium">
                        <Database className="w-5 h-5" /> PCB1
                    </div>
                    <motion.div
                        animate={{ opacity: step === 3 || step === 4 ? 1 : 0.4 }}
                        className={`w-full h-28 border-2 rounded-2xl flex items-center justify-center font-bold text-lg transition-colors ${step === 3 ? 'bg-emerald-900/40 border-emerald-500/50 text-emerald-200 shadow-lg' : 'bg-transparent border-slate-700/50 text-slate-600'}`}
                    >
                        {step === 3 ? 'Executing' : 'Idle'}
                    </motion.div>
                </div>
            </div>

            {/* Interactive Controls */}
            <div className="absolute bottom-12 flex gap-6 z-30">
                <button
                    onClick={resetState}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all shadow-lg border border-slate-700 font-semibold"
                >
                    <RotateCcw className="w-5 h-5" /> Reset Demo
                </button>
                <button
                    onClick={nextStep}
                    disabled={step >= 5}
                    className="flex items-center gap-2 px-8 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/30 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed font-semibold group relative overflow-hidden"
                >
                    <span className="relative z-10 flex items-center gap-2">Next Step <Play className="w-5 h-5" /></span>
                    {step < 5 && (
                        <motion.div
                            className="absolute inset-0 bg-white/20"
                            animate={{ x: ['-100%', '100%'] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                        />
                    )}
                </button>
            </div>
        </div>
    );
}
