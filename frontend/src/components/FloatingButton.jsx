import { motion } from "framer-motion";


export default function FloatingBookingButton() {
  return (
    <motion.a
      href="/dat-lich"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="
        fixed bottom-6 right-6 
        bg-green-600 text-white font-semibold 
        px-6 py-3 rounded-full shadow-xl z-50 
        animate-bounce-slow
      "
    >
      Đặt lịch ngay 
    </motion.a>
  );
}
