import { ButtonDemo } from "../components/common/ButtonDemo";

export default function TestUi() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
        Binance Frontend Clone
        <ButtonDemo />
      </h1>
    </div>
  );
}