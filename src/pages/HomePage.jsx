const HomePage = () => {
  return (
    <>
      <SectionOne />
    </>
  );
};

export default HomePage;

function SectionOne() {
  return (
    <>
      <section
        id="landingsection"
        className="relative h-screen w-screen"
      ></section>
      <section className="absolute inset-0 bg-black/50 h-screen w-screen z-10 ">
        <div className="h-screen w-screen text-white gap-2 flex justify-center items-center flex-col">
          <div className="w-1/2">
            <h1 className="text-6xl font-extrabold tracking-tight text-center">
              Unlimited movies, TV <br /> shows and more
            </h1>
            <p className="text-center text-xl font-bold mt-3">
              Starts at ₹149. cancel at any time
            </p>
          </div>
          <div className="w-1/2 p-2">
            <h3 className="text-center">
              ready to watch? Enter your email to create or restart your
              membership.
            </h3>
          </div>
          <div>
            <input 
              type="email"
              className="[focus:border-2] peer border-white font-samibold inline inline-gray-400 rounded-md bg-black/50 z-10 h-15 w-80 p-1"
              placeholder="Email address"
            />
            <button className="font-extrabold bg-[#e50914] border-red-2 ml-4 h-15 w-55 rounded-md hover:bg-red-700">
              Get started &gt;
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
