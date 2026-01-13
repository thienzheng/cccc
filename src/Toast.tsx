type ToastProps = {
  show: boolean;
  message: string;
};

export default function Toast({ show, message }: ToastProps) {
  if (!show) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        background: "#28a745",
        color: "#fff",
        padding: "12px 18px",
        borderRadius: 6,
        zIndex: 9999,
      }}
    >
      ✅ {message}
    </div>
  );
}

