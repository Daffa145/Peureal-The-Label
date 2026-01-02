"use client";
import { motion } from "framer-motion";

export default function Home() {
    return (
        <div className="min-h-screen pt-5 font-sans overflow-x-hidden">

            {/* ===== VIDEO HERO ===== */}
            <motion.div
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 10, scale: 1 }}
                transition={{ duration: 5, ease: "easeOut" }}
                className="relative w-full h-[80vh] overflow-hidden rounded-2xl shadow-xl shadow-black/10"
            >
                <video
                    src="/vidcs.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                />
            </motion.div>

            {/* ===== CONTENT ===== */}
            <main className="mx-auto max-w-7xl px-6 sm:px-12 py-20">
                {/* <motion.div
                    initial={{ opacity: 0, y: 1 }}
                    animate={{ opacity: 1, y: 0 }}          // ⬅️ PAGE LOAD
                    whileInView={{ opacity: 1, y: 0 }}      // ⬅️ SCROLL
                    transition={{ duration: .8, ease: "easeOut" }}
                    viewport={{ once: false, margin: "-100px" }}
                    className="bg-white rounded-3xl shadow-xl shadow-black/10 border border-zinc-100 p-10 sm:p-14"
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="text-5xl font-bold text-zinc-900 mb-4"
                    >
                        Peureal.The Label
                    </motion.h1>

                     <motion.p
                        initial={{ opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-xl text-zinc-600 mb-10 text-justify"
                        whileHover={{ scale: 1.02 }}
                    >
                        Solusi label modern yang menghadirkan kualitas, ketepatan, dan desain profesional
                        untuk kebutuhan bisnis Anda.
                    </motion.p>

                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.50 }}
                        className=""
                    >
                        <h2 className="text-3xl font-semibold mb-3 text-zinc-800">
                            Tentang Kami
                        </h2>
                        <p className="text-xl text-zinc-600 leading-7 text-justify">
                            Peurel The Label menghadirkan busana muslim, pakaian wanita, dan pria yang memadukan
                            nilai kesederhanaan, estetika, serta kenyamanan dalam setiap desain.
                            Kami percaya bahwa berpakaian adalah bagian dari identitas dan ekspresi diri
                            yang tetap selaras dengan nilai dan keanggunan.
                        </p>
                    </motion.section>

                </motion.div> */}
                <p className="text-4xl text-center font-semibold mt-2 text-zinc-700 leading-7">
                    Categories
                </p>
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="mt-12"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: "COMING SOON", image: "/img/muslim.jpg" },
                            { name: "COMING SOON", image: "/img/wanita.jpg" },
                            { name: "COMING SOON", image: "/img/pria.jpg" },
                            { name: "COMING SOON", image: "/img/casual.jpg" },
                            { name: "COMING SOON", image: "/img/formal.jpg" },
                            { name: "COMING SOON", image: "/img/daily.jpg" },
                            { name: "COMING SOON", image: "/img/premium.jpg" },
                            { name: "COMING SOON", image: "/img/limited.jpg" },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.04, y: -6 }}
                                transition={{ type: "spring", stiffness: 160 }}
                                className="group relative overflow-hidden rounded-xl shadow-xl shadow-black/15 border border-zinc-200 w-full">
                                <img src={item.image} alt={item.name} className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-110"/>

                                <div className="absolute inset-0 bg-black/20 flex items-end p-6">
                                    <h3 className="text-white text-xl tracking-wide flex items-center justify-center text-3xl sm:text-2xl uppercase">
                                        {item.name}
                                    </h3>   
                                </div>
                            </motion.div>


                        ))}
                    </div>
                </motion.section>


            </main>

        </div>
    );
}
