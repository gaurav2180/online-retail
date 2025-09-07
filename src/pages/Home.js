export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-white">
      <h2 className="text-3xl font-semibold text-blue-600 mb-4 tracking-tight">
        Welcome to Online Shopping!
      </h2>
      <p className="text-gray-600 text-lg max-w-xl text-center">
        Discover, shop, and enjoy the best deals on your favorite products.<br />
        <span className="text-blue-500 font-medium"> Sign up </span> or <span className="text-blue-500 font-medium">Log in</span> to get started!
      </p>
    </div>
  );
}