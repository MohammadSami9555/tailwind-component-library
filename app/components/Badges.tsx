export default function Badges() {
  return (
    <div className="flex flex-wrap gap-3 justify-center">

      <span className="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
        Primary
      </span>

      <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">
        Success
      </span>

      <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-800">
        Warning
      </span>

      <span className="px-3 py-1 rounded-full text-sm bg-red-100 text-red-700">
        Danger
      </span>

      <span className="px-3 py-1 rounded-full text-sm border">
        Outline
      </span>

    </div>
  );
}
