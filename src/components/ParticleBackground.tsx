import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { type Container } from "@tsparticles/engine";
import { loadLinksPreset } from "@tsparticles/preset-links";

const ParticleBackground = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadLinksPreset(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = async (container?: Container): Promise<void> => {
    console.log(container);
  };

  const options = {
    preset: "links",
    background: {
      color: {
        value: "#0d1117", // A dark charcoal color
      },
    },
    particles: {
      color: {
        value: "#2196f3", // Electric blue particles
      },
      links: {
        color: "#2196f3", // Electric blue links
        distance: 150,
        enable: true,
        opacity: 0.5,
        width: 1,
      },
    },
  };

  if (init) {
    return (
      <Particles
        id="tsparticles"
        particlesLoaded={particlesLoaded}
        options={options}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: -1,
        }}
      />
    );
  }

  return <></>;
};

export default ParticleBackground;
