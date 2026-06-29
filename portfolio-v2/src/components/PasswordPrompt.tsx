import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Unlock, ShieldAlert, ArrowRight, X } from "lucide-react";
import { storage, storageKeys } from "../services/storage";

interface PasswordPromptProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PasswordPrompt({
  isOpen,
  onClose,
  onSuccess,
}: PasswordPromptProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Retrieve the configured password through the storage service or fall back to default
    const savedPassword =
      storage.getText(storageKeys.password) || "landell2026";

    if (password === savedPassword) {
      setError(false);
      setIsUnlocking(true);

      // Simulate high-tech authentication delay
      setTimeout(() => {
        onSuccess();
        setPassword("");
        setIsUnlocking(false);
      }, 800);
    } else {
      setError(true);
      // Vibrate if supported
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate(100);
      }
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (error) setError(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="password-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#030712]/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative w-full max-w-md bg-slate-950/85 border border-white/10 rounded-2xl p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* Ambient cyber glow */}
            <div
              className={`absolute top-0 left-1/2 -translate-x-1/2 w-40 h-1 bg-gradient-to-r transition-all duration-500 ${
                error
                  ? "from-red-500 to-rose-600"
                  : isUnlocking
                    ? "from-emerald-500 to-teal-400"
                    : "from-cyan-500 to-violet-500"
              }`}
            />

            {/* Close trigger */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5"
            >
              <X size={16} />
            </button>

            <div className="flex flex-col items-center text-center space-y-6 mt-2">
              {/* Lock Visual Indicator */}
              <div
                className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all duration-500 ${
                  error
                    ? "bg-red-500/10 border-red-500/30 text-red-400 animate-bounce"
                    : isUnlocking
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                      : "bg-cyan-500/10 border-cyan-500/20 text-cyan-400"
                }`}
              >
                {isUnlocking ? (
                  <Unlock size={22} className="animate-pulse" />
                ) : error ? (
                  <ShieldAlert size={22} />
                ) : (
                  <Lock size={22} />
                )}
              </div>

              {/* Text Header */}
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-lg text-white tracking-tight uppercase">
                  Autenticação Requerida
                </h3>
                <p className="text-xs text-slate-400 font-mono tracking-wide">
                  LANDELL_OS // CENTRAL DE CONTROLE
                </p>
              </div>

              {/* Form Input */}
              <form onSubmit={handleSubmit} className="w-full space-y-4">
                <div className="space-y-1 text-left">
                  <label className="block text-[10px] font-mono uppercase text-slate-500 tracking-widest pl-1">
                    Chave de Acesso
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      autoFocus
                      required
                      placeholder="••••••••••••"
                      value={password}
                      onChange={handleInputChange}
                      disabled={isUnlocking}
                      className={`w-full px-4 py-3 bg-slate-900/60 border rounded-xl text-center text-sm font-mono tracking-widest text-white placeholder-slate-700 focus:outline-none transition-all ${
                        error
                          ? "border-red-500/50 bg-red-500/5 focus:border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.15)]"
                          : "border-white/5 focus:border-cyan-400/40 focus:bg-slate-900 shadow-inner"
                      }`}
                    />
                  </div>
                </div>

                {/* Error status feedback */}
                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-[11px] font-mono text-red-400 text-center bg-red-500/5 py-1.5 rounded-lg border border-red-500/10"
                    >
                      Acesso Negado: Código de segurança inválido.
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Submit trigger button */}
                <button
                  type="submit"
                  disabled={isUnlocking}
                  className={`w-full py-3.5 rounded-xl font-mono text-xs font-bold tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isUnlocking
                      ? "bg-emerald-500 text-slate-950 font-bold shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                      : "bg-cyan-400 hover:bg-cyan-300 text-slate-950 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                  }`}
                >
                  <span>
                    {isUnlocking ? "SESSÃO INICIADA" : "DESBLOQUEAR TERMINAL"}
                  </span>
                  {!isUnlocking && <ArrowRight size={13} />}
                </button>
              </form>

              {/* Password hint footer for developer and reviewer accessibility */}
              <div className="pt-4 border-t border-white/5 w-full text-[10px] font-mono text-slate-500 flex flex-col gap-1 items-center justify-center">
                <p>AUTENTICADOR SECURE_SHIELD_V2</p>
                <p className="text-cyan-400/60">
                  Dica: Senha padrão é{" "}
                  <span className="text-cyan-400 font-bold">landell2026</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
