import { motion } from "framer-motion";
import { WashingMachine, Shirt, Sparkles } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const SERVICES = [
  {
    icon: WashingMachine,
    title: "Lavado doméstico",
    description:
      "Servicio completo de lavado, secado y doblado para tu ropa del día a día. Fresca y perfectamente doblada cuando la necesites.",
    iconBg:  "bg-yellow-100",
    iconColor: "text-yellow-500",
    accent: "#FBBF24",
    glow: "rgba(251,191,36,0.25)",
  },
  {
    icon: Shirt,
    title: "Limpieza en seco",
    description:
      "Cuidado delicado para telas finas y ropa formal. Nuestro proceso profesional elimina manchas difíciles sin dañar la prenda.",
    iconBg:  "bg-purple-100",
    iconColor: "text-purple-500",
    accent: "#A855F7",
    glow: "rgba(168,85,247,0.22)",
    featured: true,
  },
  {
    icon: Sparkles,
    title: "Eliminación de manchas",
    description:
      "Las manchas más difíciles no tienen oportunidad. Nuestros especialistas aplican tratamientos avanzados para restaurar tus prendas.",
    iconBg:  "bg-pink-100",
    iconColor: "text-pink-500",
    accent: "#EC4899",
    glow: "rgba(236,72,153,0.22)",
  },
  {
    icon: WashingMachine,
    title: "Planchado profesional",
    description:
      "Acabado impecable para cada prenda. Nuestro servicio de planchado mantiene tus uniformes y ropa formal perfectos para cualquier ocasión.",
    iconBg:  "bg-blue-100",
    iconColor: "text-blue-500",
    accent: "#3B82F6",
    glow: "rgba(59,130,246,0.22)",
  },
];

const cardVariant = {
  hidden:  { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ServicesSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Encabezado */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-sm font-bold text-primary tracking-widest uppercase mb-3">
            Lo que ofrecemos
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark">
            Nuestros servicios de lavandería
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Desde lavado cotidiano hasta limpiezas especializadas y planchado profesional — tenemos
            el servicio perfecto para cada prenda y cada necesidad.
          </p>
        </motion.div>

        {/* Tarjetas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.title}
              custom={i}
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{
                y: -8,
                boxShadow: `0 24px 56px ${svc.glow}`,
                transition: { duration: 0.22 },
              }}
              className={`relative bg-white rounded-3xl p-8 shadow-sm flex flex-col items-center text-center transition-shadow duration-300 ${
                svc.featured ? "ring-2 ring-primary/30" : ""
              }`}
            >
              {svc.featured && (
                <motion.span
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full"
                >
                  Más popular
                </motion.span>
              )}

              {/* Ícono con pulso */}
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.5 } }}
                className={`w-16 h-16 ${svc.iconBg} rounded-2xl flex items-center justify-center mb-5 shadow-sm`}
              >
                <svc.icon className={`w-8 h-8 ${svc.iconColor}`} />
              </motion.div>

              <h3 className="text-lg font-bold text-dark mb-3">{svc.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">{svc.description}</p>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="mt-auto inline-flex items-center text-sm font-semibold transition-colors duration-200"
                style={{ color: svc.accent }}
              >
                Saber más →
              </motion.a>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-full shadow-sm hover:bg-primary/90 transition-colors duration-200"
          >
            Ver todos los servicios
          </motion.a>
        </div>
      </div>
    </section>
  );
}
