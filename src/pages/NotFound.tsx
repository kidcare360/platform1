import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Baby, Home } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-brand-50 to-white flex items-center justify-center font-cairo"
      dir="rtl"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center px-4"
      >
        <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Baby className="w-10 h-10 text-brand-600" />
        </div>
        <h1 className="text-8xl font-bold text-brand-600 mb-4 font-poppins">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">الصفحة غير موجودة</h2>
        <p className="text-gray-500 mb-9 max-w-md mx-auto">
          عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها إلى مكان آخر.
        </p>
        <Button
          size="lg"
          className="bg-brand-600 hover:bg-brand-700"
          onClick={() => navigate("/")}
        >
          <Home className="w-4 h-4 ml-2" />
          العودة للرئيسية
        </Button>
      </motion.div>
    </div>
  );
}
