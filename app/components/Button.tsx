interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary" | "outline" | "danger";
}

export default function Button({ label, variant = "primary" }: ButtonProps) {
  const base =
    "px-4 py-2 rounded-lg font-medium transition focus:outline-none focus:ring";

  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-600 text-white hover:bg-gray-700",
    outline:
      "border border-gray-600 text-gray-700 hover:bg-gray-100 dark:text-white",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return <button className={`${base} ${styles[variant]}`}>{label}</button>;
}
