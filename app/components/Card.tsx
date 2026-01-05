interface CardProps {
  title: string;
  description: string;
}

export default function Card({ title, description }: CardProps) {
  return (
    <div className="w-72 p-5 rounded-2xl border shadow-lg bg-white/60 backdrop-blur">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-sm text-gray-700">{description}</p>
    </div>
  );
}
