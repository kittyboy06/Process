import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, HardDrive, Cpu, ArrowRight, Play, RotateCcw } from 'lucide-react';

type Process = { id: string; name: string; color: string };

export default function ProcessQueuesSlide() {
    const initialJobQueue = [
        { id: 'p1', name: 'P1', color: 'bg-emerald-500' },
        { id: 'p2', name: 'P2', color: 'bg-blue-500' },
        { id: 'p3', name: 'P3', color: 'bg-indigo-500' },
    ];

    const [jobQueue, setJobQueue] = useState<Process[]>(initialJobQueue);
    const [readyQueue, setReadyQueue] = useState<Process[]>([]);
    const [cpuQueue, setCpuQueue] = useState<Process[]>([]);

    // 0: Initial, 1: P1 to Ready, 2: P1 to CPU, 3: P2 to Ready, 4: P1 Done / P2 to CPU, 5: End
    const [step, setStep] = useState(0);

    const nextStep = () => {
        if (step === 0 && jobQueue.length > 0) {
            setJobQueue(prev => prev.filter(p => p.id !== 'p1'));
            setReadyQueue(prev => [...prev, { id: 'p1', name: 'P1', color: 'bg-emerald-500' }]);
            setStep(1);
        } else if (step === 1 && readyQueue.length > 0) {
            setReadyQueue(prev => prev.filter(p => p.id !== 'p1'));
            setCpuQueue(prev => [...prev, { id: 'p1', name: 'P1', color: 'bg-emerald-500' }]);
            setStep(2);
        } else if (step === 2 && jobQueue.length > 0) {
            setJobQueue(prev => prev.filter(p => p.id !== 'p2'));
            setReadyQueue(prev => [...prev, { id: 'p2', name: 'P2', color: 'bg-blue-500' }]);
            setStep(3);
        } else if (step === 3 && cpuQueue.length > 0) {
            // P1 finishes, P2 to CPU
            setCpuQueue([]);
            setReadyQueue(prev => prev.filter(p => p.id !== 'p2'));
            setCpuQueue(prev => [...prev, { id: 'p2', name: 'P2', color: 'bg-blue-500' }]);
            setStep(4);
        } else if (step === 4) {
            setCpuQueue([]);
            setStep(5);
        }
    };

    const resetState = () => {
        setJobQueue(initialJobQueue);
        setReadyQueue([]);
        setCpuQueue([]);
        setStep(0);
    };

    const QueueBox = ({ title, icon: Icon, items, colorClass }: any) => (
        <div className={`flex flex-col items-center w-64 p-6 rounded-3xl border bg-slate-800/40 backdrop-blur-md shadow-xl ${colorClass}`}>
            <div className="flex items-center gap-3 mb-6">
                <Icon className="w-8 h-8 opacity-80" />
                <h3 className="text-xl font-bold tracking-wide">{title}</h3>
            </div>
            <div className="w-full h-48 border-2 border-dashed border-slate-600/50 rounded-2xl p-4 flex flex-col gap-3 overflow-hidden bg-slate-900/30 shadow-inner align-top">
                <AnimatePresence>
                    {items.map((p: Process) => (
                        <motion.div
                            layoutId={p.id}
                            key={p.id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ type: "spring", stiffness: 120, damping: 15 }}
                            className={`w-full py-3 rounded-xl shadow-lg border border-white/20 text-center font-bold text-lg text-white ${p.color}`}
                        >
                            {p.name}
                        </motion.div>
                    ))}
                </AnimatePresence>
                {items.length === 0 && (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 italic text-sm">Empty</div>
                )}
            </div>
        </div>
    );

    return (
        <div className="flex flex-col items-center justify-center w-full h-full relative">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-bold mb-16 text-slate-100 tracking-[0.2em] uppercase origin-center"
            >
                Scheduling Queues
            </motion.h2>

            <div className="flex items-center justify-center mt-8 gap-8">
                <QueueBox title="Job Queue" icon={HardDrive} items={jobQueue} colorClass="border-purple-500/30 text-purple-100" />
                <ArrowRight className="w-10 h-10 text-slate-600" />
                <QueueBox title="Ready Queue" icon={Server} items={readyQueue} colorClass="border-blue-500/30 text-blue-100" />
                <ArrowRight className="w-10 h-10 text-slate-600" />
                <QueueBox title="CPU (Running)" icon={Cpu} items={cpuQueue} colorClass="border-emerald-500/30 text-emerald-100" />
            </div>

            {/* Interactive Controls */}
            <div className="absolute bottom-12 flex gap-6 mt-16 z-30">
                <button
                    onClick={resetState}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all shadow-lg border border-slate-700 font-semibold"
                >
                    <RotateCcw className="w-5 h-5" /> Reset Demo
                </button>
                <button
                    onClick={nextStep}
                    disabled={step >= 5}
                    className="flex items-center gap-2 px-8 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/30 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                >
                    Next Step <Play className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
