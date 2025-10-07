"use client";

import { motion } from 'framer-motion';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, Shield, Trophy, Users, BookOpen } from 'lucide-react';

export default function AboutSection() {
  console.log("AboutSection component rendered");

  const values = [
    { icon: <Heart className="w-8 h-8" />, title: "Rispetto", description: "Il fondamento di ogni relazione nel judo, verso se stessi, gli altri e l'arte marziale" },
    { icon: <Shield className="w-8 h-8" />, title: "Disciplina", description: "L'autocontrollo e la costanza che portano al miglioramento continuo" },
    { icon: <Trophy className="w-8 h-8" />, title: "Eccellenza", description: "La ricerca costante del miglioramento tecnico e personale" },
    { icon: <Users className="w-8 h-8" />, title: "Comunità", description: "Un ambiente familiare dove crescere insieme nel rispetto reciproco" }
  ];

  const philosophy = [
    { japanese: "精力善用", romaji: "Claudio Civica", meaning: "Miglior impiego dell'energia", description: "Utilizzare la forza nel modo più efficace possibile" },
    { japanese: "自他共栄", romaji: "Federica Civica", meaning: "Prosperità reciproca", description: "Crescere insieme aiutandosi a vicenda" }
  ];

  return (
    <section 
      id="chi-siamo" 
      className="pt-8 pb-24 bg-gradient-to-br from-judo-amaranto via-judo-dark to-judo-amaranto/90 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-black mb-6 tracking-tight">
            CHI <span className="text-[#3C69AE]">SIAMO</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Più di una palestra: una famiglia unita dalla passione per il judo e i suoi valori immortali
          </p>
        </motion.div>

        {/* Philosophy Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-display font-black text-[#3C69AE] mb-4 tracking-wide">
              LA FILOSOFIA DEL JUDO
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              I principi fondamentali che guidano la nostra pratica e la nostra vita
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {philosophy.map((principle, index) => (
              <motion.div
                key={principle.romaji}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-[#3C69AE]/20 shadow-glass hover:shadow-hover transition-all duration-300"
              >
                <div className="text-center">
                  <div className="text-4xl font-japanese text-[#3C69AE] mb-2">{principle.japanese}</div>
                  <div className="text-lg font-display font-bold text-white mb-2 tracking-wide">
                    {principle.romaji.toUpperCase()}
                  </div>
                  <div className="text-[#3C69AE] mb-3">{principle.meaning}</div>
                  <p className="text-gray-300 text-sm">{principle.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-display font-black text-white mb-4 tracking-wide">I NOSTRI VALORI</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Principi che guidano ogni aspetto della nostra pratica e della nostra comunità
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all duration-300 h-full rounded-2xl shadow-glass hover:shadow-hover">
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-[#3C69AE]/20 rounded-2xl text-[#3C69AE] mb-6">
                      {value.icon}
                    </div>
                    <h4 className="text-xl font-display font-black text-white mb-3 tracking-wide">
                      {value.title.toUpperCase()}
                    </h4>
                    <p className="text-gray-300 text-sm leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Our Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 md:p-16 border border-[#3C69AE]/30 shadow-glass">
            <BookOpen className="w-12 h-12 text-[#3C69AE] mx-auto mb-6" />
            <h3 className="text-3xl font-display font-black text-white mb-6 tracking-tight">LA NOSTRA STORIA</h3>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                Fondato nel 2008, il nostro dojo è nato dalla passione di un gruppo di judoka esperti 
                che hanno voluto portare a Rieti l'autentica tradizione del judo giapponese.
              </p>
              <p>
                Negli anni abbiamo formato centinaia di atleti, alcuni dei quali hanno raggiunto 
                risultati di eccellenza a livello regionale e nazionale. Ma il nostro orgoglio più grande 
                sono le persone che hanno trovato nel judo un modo per crescere e migliorarsi.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <Badge className="bg-[#3C69AE] text-white text-base px-6 py-3 rounded-full shadow-modern font-display font-bold tracking-wide">
                  15+ ANNI ESPERIENZA
                </Badge>
                <Badge className="bg-judo-amaranto text-white text-base px-6 py-3 rounded-full shadow-modern font-display font-bold tracking-wide">
                  200+ ATLETI FORMATI
                </Badge>
                <Badge className="bg-[#3C69AE] text-white text-base px-6 py-3 rounded-full shadow-modern font-display font-bold tracking-wide">
                  AFFILIAZIONE FIJLKAM
                </Badge>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
