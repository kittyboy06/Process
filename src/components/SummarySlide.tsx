import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const summaryPoints = [
    "A process is a program in execution.",
    "Processes cycle through New, Ready, Running, Waiting, and Terminated states.",
    "The PCB contains vital information about each process (State, PC, Registers).",
    "Queues (Job, Ready, Device) manage processes in the OS scheduling system.",
    "Context switching lets the CPU jump between processes by saving/loading PCBs."
];

export default function SummarySlide() {
    return (
        <div className="flex flex-col items-start justify-center max-w-4xl mx-auto w-full h-full px-12">
            <motion.h2
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="text-6xl font-black mb-12 text-white"
            >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">Summary</span>
            </motion.h2>

            <motion.div
                initial="hidden"
                animate="show"
                variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { staggerChildren: 0.2 } }
                }}
                className="flex flex-col gap-6"
            >
                {summaryPoints.map((point, index) => (
                    <motion.div
                        key={index}
                        variants={{
                            hidden: { opacity: 0, x: -30 },
                            show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } }
                        }}
                        className="flex items-center gap-6 p-6 rounded-2xl bg-slate-800/40 border border-slate-700/50 backdrop-blur-sm shadow-xl"
                    >
                        <div className="p-2 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full shadow-[0_0_20px_rgba(20,184,166,0.3)]">
                            <CheckCircle2 className="w-8 h-8 text-white" />
                        </div>
                        <p className="text-2xl text-slate-200 font-medium leading-relaxed tracking-wide">
                            {point}
                        </p>
                    </motion.div>
                ))}
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="mt-20 w-full text-center"
            >
                <p className="text-xl text-slate-500 font-bold uppercase tracking-[0.3em] flex items-center justify-center gap-3">
                    End of Presentation <ArrowRight className="w-6 h-6" />
                </p>
            </motion.div>
        </div>
    );
}
