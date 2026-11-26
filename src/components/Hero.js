import { motion } from 'framer-motion';
import PaintRevealImage from "../components/PaintRevealImage";

export default function Hero() {
    return (
        <section className="relative select-none">
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
                <motion.h1 
                    initial={{ opacity: 0, y: 28, scale: 0.72, rotate: -6, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0, filter: 'blur(0px)' }}
                    transition={{ type: "spring", stiffness: 320, damping: 18, mass: 0.7 }}
                    className="font-Graffiti text-5xl sm:text-7xl md:text-[9rem] text-text text-center drop-shadow-2xl pointer-events-none"
                >
                    ChariLi
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 18, scale: 0.82, rotate: 3 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 20, delay: 0.14 }}
                    className="font-body text-text text-center text-lg md:text-3xl mt-2 drop-shadow-md pointer-events-none bg-background/50 backdrop-blur-sm px-6 py-2 rounded-full border border-neutral-700/30"
                >
                    <strong>Creativa</strong> Audiovisual
                </motion.p>
            </div>
            <PaintRevealImage />
        </section>
    );
}

