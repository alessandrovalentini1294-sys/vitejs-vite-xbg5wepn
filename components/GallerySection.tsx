"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "./ui/card";

export default function GallerySection() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentGallery, setCurrentGallery] = useState([]);
  const [photoIndex, setPhotoIndex] = useState(0);

  const images = [
    {
      title: "Allenamento Bambini",
      description: "I più piccoli durante una lezione di judo",
      category: "Corsi",
      gallery: [
        "/gallery/allenamento1.jpg",
        "/gallery/allenamento2.jpg",
        "/gallery/allenamento3.jpg"
      ]
    },
    {
      title: "Allenamento Agonisti",
      description: "Momento di passaggio di grado",
      category: "Eventi",
      gallery: [
        "/gallery/cinture1.jpg",
        "/gallery/cinture2.jpg"
      ]
    },
    {
      title: "Competizioni Regionali/nazionali",
      description: "I nostri atleti in competizione",
      category: "Competizioni",
      gallery: [
        "public/assets/src/gallery/gare/regionale.jpg",
        "/gallery/gara2.jpg"
      ]
    },
    {
      title: "Centro estivo JudoRieti",
      description: "Il nostro centro estivo",
      category: "Competizioni",
      gallery: [
        "/gallery/gara1.jpg",
        "/gallery/gara2.jpg"
      ]
    },
    {
      title: "Eventi Organizzati",
      description: "Gli eventi organizzati",
      category: "Eventi",
      gallery: [
        "/gallery/gara1.jpg",
        "/gallery/gara2.jpg"
      ]
    },
    {
      title: "Cerimonia Cinture",
      description: "Momento di passaggio di grado",
      category: "Eventi",
      gallery: [
        "/gallery/cinture1.jpg",
        "/gallery/cinture2.jpg"
      ]
    }
  ];

  return (
    <section id="galleria" className="py-24 bg-gradient-to-br from-judo-light via-white to-[#3C69AE]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Titolo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-black mb-6 tracking-tight">
            <span className="block">
              <span className="bg-gradient-to-r from-judo-amaranto to-black bg-clip-text text-transparent">L</span>
              <span className="text-black">A NOSTRA </span>
              <span className="bg-gradient-to-r from-black to-[#3C69AE] bg-clip-text text-transparent">
                GALLERIA
              </span>
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Momenti di vita quotidiana nel nostro dojo: allenamenti, competizioni e la crescita dei nostri atleti
          </p>
        </motion.div>

        {/* Grid della galleria */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="cursor-pointer"
              onClick={() => {
                setCurrentGallery(image.gallery);
                setPhotoIndex(0);
                setIsOpen(true);
              }}
            >
              <Card className="overflow-hidden hover:shadow-hover transition-all duration-500 hover:-translate-y-3 group rounded-3xl bg-white/80 backdrop-blur-sm shadow-modern">
                <div className="relative aspect-[4/3] bg-gradient-to-br from-judo-amaranto to-[#3C69AE] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl font-japanese text-white/80 mb-2">柔</div>
                        <div className="text-sm text-white/60">{image.category}</div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-judo-dark/0 group-hover:bg-judo-dark/70 transition-all duration-500 flex items-center justify-center backdrop-blur-xs">
                    <div className="text-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
                      <h3 className="text-lg font-bold mb-2">{image.title}</h3>
                      <p className="text-sm text-gray-300">{image.description}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative max-w-3xl w-full"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                <img
                  src={currentGallery[photoIndex]}
                  alt={`Foto ${photoIndex + 1}`}
                  className="rounded-2xl w-full max-h-[80vh] object-contain shadow-xl"
                />
                {/* Pulsanti navigazione */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 bg-white/80 hover:bg-white text-black rounded-full p-2"
                >
                  ✕
                </button>
                {currentGallery.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setPhotoIndex((photoIndex + currentGallery.length - 1) % currentGallery.length)
                      }
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full p-3"
                    >
                      ◀
                    </button>
                    <button
                      onClick={() =>
                        setPhotoIndex((photoIndex + 1) % currentGallery.length)
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full p-3"
                    >
                      ▶
                    </button>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
