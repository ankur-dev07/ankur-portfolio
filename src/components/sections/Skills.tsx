  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-card", {
        y: 40,
        opacity: 0,
        scale: 0.92,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
        },
      });
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" className="relative py-32 px-6 md:px-[6vw]">
      <div className="max-w-6xl mx-auto">
        <p className="eyebrow-label mb-4 text-center">Toolkit</p>
        <h2 className="font-display font-semibold text-[clamp(1.8rem,4vw,3rem)] text-center mb-16">
          Technologies I <span className="text-gradient-gold">work with</span>
        </h2>

        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
        >
          {SKILLS.map(({ name, Icon, color }) => (
            <div
              key={name}
              data-cursor-hover
              className="skill-card group glass rounded-xl p-6 flex flex-col items-center gap-3 hover:-translate-y-2 hover:border-gold/50 transition-all duration-300"
            >
              <Icon
                size={34}
                color={color}
                className="opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />
              <span className="text-xs tracking-wide text-mist group-hover:text-pearl transition-colors">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
