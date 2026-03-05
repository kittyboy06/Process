import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

export default function TitleSlide() {
    return (
        <div className="flex flex-col items-center justify-center space-y-8 text-center">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <div className="p-6 bg-blue-500/20 rounded-3xl border border-blue-500/30 backdrop-blur-md mb-6 inline-block shadow-[0_0_60px_rgba(59,130,246,0.3)]">
                    <Cpu className="w-24 h-24 text-blue-400" />
                </div>
            </motion.div>
            <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-6xl md:text-8xl font-black tracking-tight bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent drop-shadow-sm pb-2"
            >
                OS Process
            </motion.h1>
            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-2xl md:text-3xl text-slate-300 font-light max-w-2xl leading-relaxed mt-4"
            >
                Understanding process states, PCBs, and context switching in modern Operating Systems.
            </motion.p>
        </div>
    );
}
