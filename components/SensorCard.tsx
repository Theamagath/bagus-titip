type Props = {
  title: string;
  value: string | number;
  icon: string;
};

export default function SensorCard({
  title,
  value,
  icon,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="text-4xl">{icon}</div>

      <h2 className="text-gray-500 mt-2">
        {title}
      </h2>

      <p className="text-3xl font-bold mt-3">
        {value}
      </p>
    </div>
  );
}