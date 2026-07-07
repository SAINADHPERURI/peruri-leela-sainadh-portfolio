import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Text } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Database,
  GitBranch,
  Lightbulb,
  Mail,
  MapPin,
  Network,
  Rocket,
  Sparkles,
} from "lucide-react";
import { Suspense, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Group, Mesh } from "three";

type FocusKey = "data" | "build" | "ideas";

const focusKeys: FocusKey[] = ["data", "build", "ideas"];

const skills = [
  "Python",
  "Java",
  "C",
  "Next.js",
  "React",
  "SQL",
  "Git",
  "GitHub",
  "VS Code",
  "AI tools",
];

const focusAreas: Record<
  FocusKey,
  {
    label: string;
    icon: typeof Database;
    title: string;
    detail: string;
    color: string;
    soft: string;
    shirt: string;
  }
> = {
  data: {
    label: "Data",
    icon: Database,
    title: "Data Engineering",
    detail:
      "I enjoy shaping reliable data flows, SQL-backed systems, and clean structures that make decisions easier.",
    color: "#00a6a6",
    soft: "#b8f2e6",
    shirt: "#2ec4b6",
  },
  build: {
    label: "Build",
    icon: Code2,
    title: "Full Stack Development",
    detail:
      "I build usable products across the frontend and backend, with Next.js, React, APIs, and databases.",
    color: "#ff6b35",
    soft: "#ffd6ba",
    shirt: "#ff7f50",
  },
  ideas: {
    label: "Ideas",
    icon: Lightbulb,
    title: "Practical Problem Solving",
    detail:
      "I like turning curiosity into useful experiments, clear product thinking, and real-world technical growth.",
    color: "#f2b705",
    soft: "#fff1a8",
    shirt: "#ffbe0b",
  },
};

const contacts = [
  {
    label: "Email",
    value: "perurileelasainadh06@gmail.com",
    href: "mailto:perurileelasainadh06@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "SAINADHPERURI",
    href: "https://github.com/SAINADHPERURI",
    icon: GitBranch,
  },
  {
    label: "LinkedIn",
    value: "peruri-leela-sainadh",
    href: "https://www.linkedin.com/in/peruri-leela-sainadh-713408329",
    icon: Network,
  },
  {
    label: "LeetCode",
    value: "SAINADHPERURI",
    href: "https://leetcode.com/u/SAINADHPERURI/",
    icon: Sparkles,
  },
];

function AvatarBadge({
  focus,
  index,
  activeFocus,
  onSelectFocus,
}: {
  focus: FocusKey;
  index: number;
  activeFocus: FocusKey;
  onSelectFocus: (focus: FocusKey) => void;
}) {
  const angle = (index / focusKeys.length) * Math.PI * 2 + 0.28;
  const item = focusAreas[focus];
  const isActive = activeFocus === focus;

  return (
    <group
      position={[
        Math.cos(angle) * 1.95,
        0.22 + Math.sin(angle * 1.6) * 0.34,
        Math.sin(angle) * 0.7,
      ]}
      onClick={(event) => {
        event.stopPropagation();
        onSelectFocus(focus);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <mesh scale={[isActive ? 1.08 : 0.92, isActive ? 1.08 : 0.92, 1]}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial
          color={item.color}
          emissive={item.color}
          emissiveIntensity={isActive ? 0.18 : 0.04}
          roughness={0.32}
          metalness={0.08}
        />
      </mesh>
    </group>
  );
}

function InteractiveAvatar({
  activeFocus,
  onSelectFocus,
}: {
  activeFocus: FocusKey;
  onSelectFocus: (focus: FocusKey) => void;
}) {
  const avatarRef = useRef<Group>(null);
  const headRef = useRef<Mesh>(null);
  const leftPupilRef = useRef<Mesh>(null);
  const rightPupilRef = useRef<Mesh>(null);
  const badgeRingRef = useRef<Group>(null);

  const active = focusAreas[activeFocus];

  useFrame(({ pointer, clock }, delta) => {
    const elapsed = clock.getElapsedTime();

    if (avatarRef.current) {
      avatarRef.current.rotation.y += (pointer.x * 0.28 - avatarRef.current.rotation.y) * 0.08;
      avatarRef.current.rotation.x += (-pointer.y * 0.06 - avatarRef.current.rotation.x) * 0.08;
      avatarRef.current.position.y = Math.sin(elapsed * 1.4) * 0.04 - 0.22;
    }

    if (headRef.current) {
      headRef.current.rotation.y += (pointer.x * 0.18 - headRef.current.rotation.y) * 0.1;
      headRef.current.rotation.x += (-pointer.y * 0.08 - headRef.current.rotation.x) * 0.1;
    }

    if (leftPupilRef.current && rightPupilRef.current) {
      const eyeX = pointer.x * 0.018;
      const eyeY = pointer.y * 0.012;
      leftPupilRef.current.position.x = -0.17 + eyeX;
      leftPupilRef.current.position.y = 0.08 + eyeY;
      rightPupilRef.current.position.x = 0.17 + eyeX;
      rightPupilRef.current.position.y = 0.08 + eyeY;
    }

    if (badgeRingRef.current) {
      badgeRingRef.current.rotation.y += delta * 0.34;
      badgeRingRef.current.rotation.z = Math.sin(elapsed * 0.7) * 0.04;
    }
  });

  const selectNextFocus = () => {
    const currentIndex = focusKeys.indexOf(activeFocus);
    onSelectFocus(focusKeys[(currentIndex + 1) % focusKeys.length]);
  };

  return (
    <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.5}>
      <group ref={avatarRef} position={[0, -0.22, 0]}>
        <mesh position={[0, -1.25, 0]} scale={[1.08, 0.72, 0.52]} castShadow>
          <sphereGeometry args={[1, 64, 32]} />
          <meshStandardMaterial
            color={active.shirt}
            roughness={0.38}
            metalness={0.04}
          />
        </mesh>

        <mesh position={[0, -1.22, 0.55]} scale={[0.44, 0.24, 0.08]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
        <Text
          position={[0, -1.22, 0.61]}
          fontSize={0.19}
          anchorX="center"
          anchorY="middle"
          color="#12323a"
        >
          PLS
        </Text>

        <mesh position={[0, -0.58, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.24, 0.38, 32]} />
          <meshStandardMaterial color="#ffc9a9" roughness={0.46} />
        </mesh>

        <mesh
          ref={headRef}
          position={[0, 0.06, 0]}
          castShadow
          onClick={(event) => {
            event.stopPropagation();
            selectNextFocus();
          }}
          onPointerOver={(event) => {
            event.stopPropagation();
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "auto";
          }}
        >
          <sphereGeometry args={[0.66, 64, 64]} />
          <meshStandardMaterial color="#ffd0ad" roughness={0.48} />
        </mesh>

        <mesh position={[0, 0.54, -0.05]} scale={[0.78, 0.28, 0.62]} castShadow>
          <sphereGeometry args={[1, 48, 24]} />
          <meshStandardMaterial color="#22577a" roughness={0.52} />
        </mesh>
        <mesh position={[-0.42, 0.34, 0.02]} scale={[0.24, 0.26, 0.24]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#22577a" roughness={0.5} />
        </mesh>
        <mesh position={[0.42, 0.34, 0.02]} scale={[0.24, 0.26, 0.24]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#22577a" roughness={0.5} />
        </mesh>

        <mesh position={[-0.17, 0.08, 0.61]} scale={[0.105, 0.08, 0.035]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <mesh position={[0.17, 0.08, 0.61]} scale={[0.105, 0.08, 0.035]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <mesh ref={leftPupilRef} position={[-0.17, 0.08, 0.66]} scale={[0.04, 0.04, 0.018]}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial color="#12323a" roughness={0.18} />
        </mesh>
        <mesh ref={rightPupilRef} position={[0.17, 0.08, 0.66]} scale={[0.04, 0.04, 0.018]}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial color="#12323a" roughness={0.18} />
        </mesh>

        <mesh position={[-0.17, 0.08, 0.66]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.15, 0.012, 12, 36]} />
          <meshStandardMaterial color="#12323a" roughness={0.25} />
        </mesh>
        <mesh position={[0.17, 0.08, 0.66]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.15, 0.012, 12, 36]} />
          <meshStandardMaterial color="#12323a" roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.08, 0.66]} scale={[0.18, 0.025, 0.025]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#12323a" roughness={0.25} />
        </mesh>

        <mesh position={[0, -0.16, 0.65]} rotation={[Math.PI / 2, 0, 0]} scale={[0.82, 0.42, 1]}>
          <torusGeometry args={[0.22, 0.012, 10, 48, Math.PI]} />
          <meshStandardMaterial color="#cf4f47" roughness={0.36} />
        </mesh>

        <mesh position={[-0.42, -0.02, 0.56]} scale={[0.095, 0.045, 0.018]}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial color="#ff9fb2" roughness={0.45} />
        </mesh>
        <mesh position={[0.42, -0.02, 0.56]} scale={[0.095, 0.045, 0.018]}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial color="#ff9fb2" roughness={0.45} />
        </mesh>

        <group ref={badgeRingRef}>
          {focusKeys.map((key, index) => (
            <AvatarBadge
              key={key}
              focus={key}
              index={index}
              activeFocus={activeFocus}
              onSelectFocus={onSelectFocus}
            />
          ))}
        </group>
      </group>
    </Float>
  );
}

function AvatarScene({
  activeFocus,
  onSelectFocus,
}: {
  activeFocus: FocusKey;
  onSelectFocus: (focus: FocusKey) => void;
}) {
  const active = focusAreas[activeFocus];

  return (
    <Canvas
      camera={{ position: [0, 0.2, 5.5], fov: 42 }}
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, preserveDrawingBuffer: true }}
      aria-label="Interactive avatar portfolio scene"
    >
      <color attach="background" args={["#fff7ed"]} />
      <ambientLight intensity={1.25} />
      <directionalLight position={[3.6, 4.5, 4]} intensity={2.2} castShadow />
      <pointLight position={[-3.2, 1.5, 2]} intensity={1.1} color="#7bdff2" />
      <pointLight position={[3.2, -1.2, 2.2]} intensity={1.05} color={active.color} />
      <Suspense fallback={null}>
        <InteractiveAvatar activeFocus={activeFocus} onSelectFocus={onSelectFocus} />
      </Suspense>
      <mesh position={[0, -1.98, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.7, 96]} />
        <meshStandardMaterial color={active.soft} roughness={0.55} />
      </mesh>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2.55}
        maxPolarAngle={Math.PI / 1.72}
        rotateSpeed={0.35}
      />
    </Canvas>
  );
}

function App() {
  const [activeFocus, setActiveFocus] = useState<FocusKey>("data");
  const active = focusAreas[activeFocus];
  const ActiveIcon = active.icon;
  const siteStyle = {
    "--accent": active.color,
    "--accent-soft": active.soft,
  } as CSSProperties;

  return (
    <main className="site-shell" style={siteStyle}>
      <section className="hero-section" id="home">
        <div className="scene-layer" aria-hidden="true">
          <AvatarScene activeFocus={activeFocus} onSelectFocus={setActiveFocus} />
        </div>

        <nav className="nav-bar" aria-label="Primary navigation">
          <a className="brand-mark" href="#home" aria-label="Peruri Leela Sainadh home">
            PLS
          </a>
          <div className="nav-actions">
            <a href="#project">Project</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-content">
          <motion.div
            className="intro-stack"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="eyebrow">
              <Rocket size={18} aria-hidden="true" />
              Open to internships and meaningful projects
            </p>
            <h1>PERURI LEELA SAINADH</h1>
            <p className="role-line">Data Engineer + Full Stack Developer</p>
            <p className="bio">
              I am a motivated student with a strong interest in technology,
              artificial intelligence, data science, and software development. I
              enjoy learning new tools, building technical skills, and exploring
              how technology can solve real-world problems.
            </p>

            <div className="hero-buttons" aria-label="Profile actions">
              <a className="primary-button" href="#project">
                <Code2 size={19} aria-hidden="true" />
                View Work
              </a>
              <a
                className="icon-button"
                href="mailto:perurileelasainadh06@gmail.com"
                aria-label="Email Peruri Leela Sainadh"
                title="Email"
              >
                <Mail size={20} aria-hidden="true" />
              </a>
              <a
                className="icon-button"
                href="https://github.com/SAINADHPERURI"
                target="_blank"
                rel="noreferrer"
                aria-label="Open GitHub profile"
                title="GitHub"
              >
                <GitBranch size={20} aria-hidden="true" />
              </a>
              <a
                className="icon-button"
                href="https://www.linkedin.com/in/peruri-leela-sainadh-713408329"
                target="_blank"
                rel="noreferrer"
                aria-label="Open LinkedIn profile"
                title="LinkedIn"
              >
                <Network size={20} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.aside
            className="focus-panel"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
          >
            <div className="focus-tabs" aria-label="Avatar color selector">
              {focusKeys.map((key) => {
                const item = focusAreas[key];
                const Icon = item.icon;
                const isActive = key === activeFocus;

                return (
                  <button
                    key={key}
                    className={isActive ? "focus-tab active" : "focus-tab"}
                    onClick={() => setActiveFocus(key)}
                    type="button"
                    title={`${item.title} focus`}
                    aria-pressed={isActive}
                  >
                    <Icon size={18} aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeFocus}
                className="focus-copy"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
              >
                <div className="focus-icon" style={{ color: active.color }}>
                  <ActiveIcon size={28} aria-hidden="true" />
                </div>
                <h2>{active.title}</h2>
                <p>{active.detail}</p>
              </motion.div>
            </AnimatePresence>
          </motion.aside>
        </div>
      </section>

      <section className="content-band project-band" id="project">
        <div className="section-heading">
          <p className="eyebrow">
            <Sparkles size={18} aria-hidden="true" />
            Featured build
          </p>
          <h2>FairEats</h2>
        </div>

        <div className="project-layout">
          <article className="project-card">
            <div>
              <p className="project-kicker">Full-stack multi-role food delivery platform</p>
              <p>
                FairEats is designed for customers, restaurants, delivery
                partners, and administrators. It supports transparent ordering
                and pricing, role-based workflows, real-time order lifecycle
                management, restaurant operations, delivery tracking, and
                platform governance inside one unified ecosystem.
              </p>
            </div>

            <div className="project-actions">
              <a
                className="secondary-button"
                href="https://project-faireats.vercel.app"
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a
                className="secondary-button muted"
                href="https://github.com/SAINADHPERURI/project_faireats"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <GitBranch size={18} aria-hidden="true" />
              </a>
            </div>
          </article>

          <div className="tech-grid" aria-label="FairEats technology stack">
            {[
              "Next.js",
              "React",
              "TypeScript",
              "Supabase",
              "PostgreSQL",
              "Tailwind CSS",
              "REST APIs",
              "Vercel",
            ].map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="content-band skills-band" id="skills">
        <div className="section-heading">
          <p className="eyebrow">
            <Database size={18} aria-hidden="true" />
            Current toolkit
          </p>
          <h2>Skills I am building with</h2>
        </div>

        <div className="skill-cloud" aria-label="Skills">
          {skills.map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.25, delay: index * 0.035 }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </section>

      <section className="content-band contact-band" id="contact">
        <div className="section-heading">
          <p className="eyebrow">
            <MapPin size={18} aria-hidden="true" />
            Nellore, Andhra Pradesh, India
          </p>
          <h2>Let us build something useful</h2>
        </div>

        <div className="contact-grid">
          {contacts.map((contact) => {
            const Icon = contact.icon;

            return (
              <a
                key={contact.label}
                className="contact-link"
                href={contact.href}
                target={contact.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={contact.href.startsWith("mailto:") ? undefined : "noreferrer"}
              >
                <Icon size={21} aria-hidden="true" />
                <span>
                  <strong>{contact.label}</strong>
                  {contact.value}
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default App;
