const StorySection = ({ data }) => {
  return (
    <section className="story-section relative h-screen w-full flex items-center justify-center overflow-hidden border-b border-white/10">
      {/* Background Image with Overlay */}
      <div
        className="bg-image absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${data.image})` }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
      </div>

      {/* Content */}
      <div className="content-box relative z-10 text-center px-6 max-w-4xl">
        <span className="block text-sm tracking-[0.5em] text-zinc-400 mb-4 uppercase">
          {data.subtitle}
        </span>
        <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 uppercase">
          {data.title}
        </h2>
        <p className="text-lg md:text-xl text-zinc-300 font-light max-w-2xl mx-auto leading-relaxed">
          {data.description}
        </p>
        <button className="mt-10 px-8 py-3 border border-white/30 hover:bg-white hover:text-black transition-all duration-500 uppercase tracking-widest text-xs">
          Découvrir
        </button>
      </div>
    </section>
  );
};

export default StorySection;
