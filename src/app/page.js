import Description from "./components/description";
import Image from "./components/image";
import Name from "./components/name";
import Price from "./components/price";

export default function Home() {
  const firstName = "";

  return (
    <section className="flex flex-col gap-8 items-center justify-center mt-50 ">
      <div className=" border rounded-2xl overflow-hidden">
        <div className="">
          <Image />
        </div>

        <div className="p-6 space-y-4 font-semibold">
          <Name />
          <Price />
          <Description />
        </div>
      </div>

      {firstName ? (
        <p className="text-2xl font-semibold">Hello {firstName}</p>
      ) : (
        <p className="text-2xl italic font-semibold">Hello There!</p>
      )}
    </section>
  );
}
