interface AlertProps {
  type?: "success" | "error" | "warning" | "info";
  message: string;
}

export default function Alert({ type = "info", message }: AlertProps) {
  const styles: Record<string, string> = {
    success: "bg-green-100 text-green-700 border-green-300",
    error: "bg-red-100 text-red-700 border-red-300",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-300",
    info: "bg-blue-100 text-blue-700 border-blue-300",
  };

  return (
    <div className={`w-full max-w-md p-3 border rounded-lg ${styles[type]}`}>
      {message}
    </div>
  );
}
