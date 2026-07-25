import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState
} from "react";
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  X
} from "lucide-react";

const ToastContext = createContext(null);

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info
};

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const counter = useRef(0);

  const dismiss = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (message, type = "success", duration = 2400) => {
      const id = ++counter.current;
      setItems((current) => [...current, { id, message, type }]);

      window.setTimeout(() => dismiss(id), duration);
      return id;
    },
    [dismiss]
  );

  const value = useMemo(
    () => ({
      toast,
      success: (message, duration) => toast(message, "success", duration),
      error: (message, duration) => toast(message, "error", duration),
      warning: (message, duration) => toast(message, "warning", duration),
      info: (message, duration) => toast(message, "info", duration)
    }),
    [toast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div className="toast-stack">
        {items.map((item) => {
          const Icon = icons[item.type] || Info;

          return (
            <div key={item.id} className={`toast toast-${item.type}`}>
              <Icon size={19} />
              <span>{item.message}</span>

              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label="Tutup notifikasi"
              >
                <X size={15} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast harus digunakan di dalam ToastProvider.");
  }

  return context;
}
