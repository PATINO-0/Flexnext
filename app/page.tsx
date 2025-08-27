export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="flex flex-col max-w-sm rounded-xl overflow-hidden shadow-lg border border-red-300 bg-white">
        {/* Imagen */}
        <div className="flex-shrink-0">
          <img
            className="w-full h-48 object-cover"
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80"
            alt="Red Heaven"
          />
        </div>

        {/* Contenido */}
        <div className="flex flex-col flex-1 p-5 gap-3">
          <h2 className="text-lg font-bold text-gray-900">Red Heaven</h2>
          <p className="text-gray-600 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Voluptatibus quia, nulla! Maiores et perferendis eaque,
            exercitationem praesentium nihil.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-auto">
            <span className="px-3 py-1 text-xs rounded-full bg-red-200 text-red-800 font-medium">
              #tailwind
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-red-200 text-red-800 font-medium">
              #frontendeverything
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
