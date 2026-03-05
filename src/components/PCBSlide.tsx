import { motion } from 'framer-motion';
import { Database, FileText, Cpu, Layers, MemoryStick, Hash, Activity } from 'lucide-react';

const pcbElements = [
    { icon: Hash, title: "Process ID", desc: "Unique integer identifying the process (PID)" },
    { icon: Activity, title: "Process State", desc: "Current state (New, Ready, Running...)" },
    { icon: Cpu, title: "Program Counter", desc: "Address of the next instruction to execute" },
    { icon: Layers, title: "CPU Registers", desc: "Accumulators, index registers, stack pointers" },
    { icon: MemoryStick, title: "Memory Info", desc: "Page tables, segment tables, limit registers" },
    { icon: FileText, title: "I/O Status", desc: "List of open files, I/O devices allocated" },
];

export default function PCBSlide() {
    return (
        <div className="flex flex-col lg:flex-row items-center justify-center w-full h-full gap-16 px-10">
            <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-start w-full max-w-md"
            >
                <div className="p-5 bg-teal-500/20 rounded-3xl border border-teal-500/30 backdrop-blur-md mb-8 inline-block shadow-[0_0_40px_rgba(20,184,166,0.3)]">
                    <Database className="w-16 h-16 text-teal-400" />
                </div>
                <h2 className="text-5xl font-black tracking-tight mb-6 text-white leading-tight">Process<br />Control Block</h2>
                <p className="text-xl text-slate-400 leading-relaxed font-light">
                    The PCB acts as the repository for any information that may vary from process to process. It is the "identity card" of a process.
                </p>
            </motion.div>

            <motion.div
                initial="hidden"
                animate="show"
                variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl"
            >
                {pcbElements.map((item, i) => {
                    const Icon = item.icon;
                    return (
                        <motion.div
                            key={i}
                            variants={{
                                hidden: { scale: 0.9, opacity: 0, y: 15 },
                                show: { scale: 1, opacity: 1, y: 0 }
                            }}
                            className="group p-6 rounded-3xl bg-slate-800/40 border border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/80 transition-all duration-300 shadow-xl hover:shadow-[0_0_40px_rgba(20,184,166,0.15)] hover:border-teal-500/40 hover:-translate-y-1"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-slate-700/60 rounded-xl group-hover:bg-teal-500/20 transition-colors duration-300">
                                    <Icon className="w-7 h-7 text-slate-300 group-hover:text-teal-400" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-100">{item.title}</h3>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    );
}
