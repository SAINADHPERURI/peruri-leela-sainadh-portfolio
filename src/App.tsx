import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Text } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Boxes,
  ChartNoAxesCombined,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Lightbulb,
  Mail,
  MapPin,
  MonitorSmartphone,
  Network,
  Rocket,
  Route,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Terminal,
  UsersRound,
  Workflow,
  Zap,
} from "lucide-react";
import { Suspense, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Group, Mesh } from "three";

type FocusKey = "data" | "build" | "ideas";
type IconComponent = typeof Database;

const focusKeys: FocusKey[] = ["data", "build", "ideas"];

const focusAreas: Record<
  FocusKey,
  {
    label: string;
    icon: IconComponent;
    title: string;
    detail: string;
    color: string;
    soft: string;
    shirt: string;
    quote: string;
  }
> = {
  data: {
    label: "Data",
    icon: Database,
    title: "Data Systems",
    detail:
      "I turn raw product activity into reliable structures with SQL, clean models, and workflows that teams can trust.",
    color: "#00a6a6",
    soft: "#b8f2e6",
    shirt: "#2ec4b6",
    quote: "Pipelines, schemas, clarity",
  },
  build: {
    label: "Build",
    icon: Code2,
    title: "Full Stack Apps",
    detail:
      "I build practical web products with React, Next.js, APIs, authentication, databases, and deployment-ready polish.",
    color: "#ff6b35",
    soft: "#ffd6ba",
    shirt: "#ff7f50",
    quote: "Frontends, APIs, releases",
  },
  ideas: {
    label: "Ideas",
    icon: Lightbulb,
    title: "Product Thinking",
    detail:
      "I like shaping messy problems into useful experiments, thoughtful interfaces, and measurable technical progress.",
    color: "#f2b705",
    soft: "#fff1a8",
    shirt: "#ffbe0b",
    quote: "Curiosity into usable systems",
  },
};

const highlights = [
  { value: "4", label: "role ecosystems" },
  { value: "8+", label: "core technologies" },
  { value: "1", label: "flagship product" },
];

const stackGroups = [
  {
    title: "Languages",
    icon: Terminal,
    items: ["Python", "Java", "C", "SQL"],
  },
  {
    title: "Product Stack",
    icon: MonitorSmartphone,
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Data + Cloud",
    icon: ServerCog,
    items: ["Supabase", "PostgreSQL", "REST APIs", "Vercel"],
  },
  {
    title: "Workflow",
    icon: Workflow,
    items: ["Git", "GitHub", "VS Code", "AI tools"],
  },
];

const projectRoles = [
  {
    label: "Customers",
    icon: UsersRound,
    detail: "Transparent ordering and pricing.",
  },
  {
    label: "Restaurants",
    icon: Boxes,
    detail: "Menu, order, and operations flow.",
  },
  {
    label: "Delivery",
    icon: Route,
    detail: "Lifecycle and tracking visibility.",
  },
  {
    label: "Admins",
    icon: ShieldCheck,
    detail: "Governance across the platform.",
  },
];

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
      <mesh scale={[isActive ? 1.12 : 0.86, isActive ? 1.12 : 0.86, 1]}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial
          color={item.color}
          emissive={item.color}
          emissiveIntensity={isActive ? 0.2 : 0.04}
          roughness={0.28}
          metalness={0.12}
        />
      </mesh>
    </group>
  );
}

function SceneRibbons({ activeFocus }: { activeFocus: FocusKey }) {
  const active = focusAreas[activeFocus];
  const ribbonRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (ribbonRef.current) {
      ribbonRef.current.rotation.y += delta * 0.18;
      ribbonRef.current.rotation.z -= delta * 0.08;
    }
  });

  return (
    <group ref={ribbonRef} position={[0, -0.08, -0.18]}>
      <mesh rotation={[1.3, 0.24, 0.24]}>
        <torusGeometry args={[1.7, 0.012, 12, 160]} />
        <meshStandardMaterial color={active.color} roughness={0.3} metalness={0.12} />
      </mesh>
      <mesh rotation={[1.12, -0.58, 1.12]}>
        <torusGeometry args={[2.05, 0.01, 12, 160]} />
        <meshStandardMaterial color="#22577a" roughness={0.35} metalness={0.08} />
      </mesh>
      <mesh rotation={[1.4, 0.92, -0.7]}>
        <torusGeometry args={[2.32, 0.008, 12, 160]} />
        <meshStandardMaterial color="#ffffff" roughness={0.28} metalness={0.04} />
      </mesh>
    </group>
  );
}

function FloatingPanel3D({
  position,
  color,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh>
        <boxGeometry args={[0.58, 0.36, 0.035]} />
        <meshStandardMaterial color="#ffffff" roughness={0.34} metalness={0.04} />
      </mesh>
      <mesh position={[-0.14, 0.05, 0.025]} scale={[0.22, 0.035, 0.012]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} roughness={0.38} />
      </mesh>
      <mesh position={[0.1, -0.06, 0.025]} scale={[0.34, 0.035, 0.012]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#d7eef0" roughness={0.42} />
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
  const cursorRef = useRef({ x: 0, y: 0 });
  const active = focusAreas[activeFocus];

  useEffect(() => {
    const updateCursor = (event: PointerEvent) => {
      cursorRef.current.x = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth) * 2 - 1));
      cursorRef.current.y = Math.max(-1, Math.min(1, -(event.clientY / window.innerHeight) * 2 + 1));
    };

    window.addEventListener("pointermove", updateCursor, { passive: true });
    return () => window.removeEventListener("pointermove", updateCursor);
  }, []);

  useFrame(({ clock }, delta) => {
    const elapsed = clock.getElapsedTime();
    const { x, y } = cursorRef.current;

    if (avatarRef.current) {
      avatarRef.current.rotation.y += (x * 0.58 - avatarRef.current.rotation.y) * 0.13;
      avatarRef.current.rotation.x += (-y * 0.18 - avatarRef.current.rotation.x) * 0.11;
      avatarRef.current.position.x += (x * 0.2 - avatarRef.current.position.x) * 0.09;
      avatarRef.current.position.y = Math.sin(elapsed * 1.4) * 0.045 - 0.22;
    }

    if (headRef.current) {
      headRef.current.rotation.y += (x * 0.42 - headRef.current.rotation.y) * 0.16;
      headRef.current.rotation.x += (-y * 0.2 - headRef.current.rotation.x) * 0.16;
    }

    if (leftPupilRef.current && rightPupilRef.current) {
      const eyeX = x * 0.042;
      const eyeY = y * 0.026;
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
        <SceneRibbons activeFocus={activeFocus} />
        <FloatingPanel3D position={[-1.45, 0.96, -0.42]} color={active.color} scale={0.95} />
        <FloatingPanel3D position={[1.48, 0.6, -0.52]} color="#ff6b35" scale={0.78} />

        <mesh position={[0, -1.25, 0]} scale={[1.08, 0.72, 0.52]} castShadow>
          <sphereGeometry args={[1, 64, 32]} />
          <meshStandardMaterial color={active.shirt} roughness={0.38} metalness={0.04} />
        </mesh>

        <mesh position={[0, -1.22, 0.55]} scale={[0.44, 0.24, 0.08]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
        <Text position={[0, -1.22, 0.61]} fontSize={0.19} anchorX="center" anchorY="middle" color="#12323a">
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
      <ambientLight intensity={1.22} />
      <directionalLight position={[3.6, 4.5, 4]} intensity={2.35} castShadow />
      <pointLight position={[-3.2, 1.5, 2]} intensity={1.12} color="#7bdff2" />
      <pointLight position={[3.2, -1.2, 2.2]} intensity={1.08} color={active.color} />
      <Suspense fallback={null}>
        <InteractiveAvatar activeFocus={activeFocus} onSelectFocus={onSelectFocus} />
      </Suspense>
      <mesh position={[0, -1.98, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.9, 96]} />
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
            <a href="#skills">Stack</a>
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
              Student builder creating data-rich products
            </p>
            <h1>PERURI LEELA SAINADH</h1>
            <p className="role-line">Data Engineer + Full Stack Developer</p>
            <p className="bio">
              I design and build practical technology systems across data, product,
              and software. My current focus is reliable full-stack applications,
              clean data structures, and products that solve real workflow problems.
            </p>

            <div className="hero-buttons" aria-label="Profile actions">
              <a className="primary-button" href="#project">
                <Code2 size={19} aria-hidden="true" />
                View FairEats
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

            <div className="hero-metrics" aria-label="Portfolio highlights">
              {highlights.map((item) => (
                <span key={item.label}>
                  <strong>{item.value}</strong>
                  {item.label}
                </span>
              ))}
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
                <p className="focus-quote">{active.quote}</p>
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
            Featured system
          </p>
          <h2>FairEats turns food delivery into a transparent operating system.</h2>
        </div>

        <div className="project-showcase">
          <article className="project-story">
            <p className="project-kicker">Full-stack multi-role food delivery platform</p>
            <p>
              FairEats is designed for customers, restaurants, delivery partners,
              and administrators. It supports transparent ordering and pricing,
              role-based workflows, real-time order lifecycle management,
              restaurant operations, delivery tracking, and platform governance
              inside one unified ecosystem.
            </p>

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

          <div className="product-board" aria-label="FairEats workflow preview">
            <div className="board-topline">
              <span>FairEats Control Layer</span>
              <strong>Live product model</strong>
            </div>
            <div className="flow-map">
              {projectRoles.map((role, index) => {
                const Icon = role.icon;
                return (
                  <motion.div
                    className="flow-node"
                    key={role.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.28, delay: index * 0.05 }}
                  >
                    <Icon size={22} aria-hidden="true" />
                    <strong>{role.label}</strong>
                    <span>{role.detail}</span>
                  </motion.div>
                );
              })}
            </div>
            <div className="signal-strip">
              <span>Order lifecycle</span>
              <span>Transparent pricing</span>
              <span>Platform governance</span>
            </div>
          </div>
        </div>
      </section>

      <section className="content-band skills-band" id="skills">
        <div className="section-heading">
          <p className="eyebrow">
            <Layers3 size={18} aria-hidden="true" />
            Builder stack
          </p>
          <h2>A toolkit shaped for data, interfaces, and deployable products.</h2>
        </div>

        <div className="stack-grid" aria-label="Skills">
          {stackGroups.map((group, groupIndex) => {
            const Icon = group.icon;
            return (
              <motion.article
                className="stack-lane"
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.3, delay: groupIndex * 0.06 }}
              >
                <div className="lane-heading">
                  <Icon size={22} aria-hidden="true" />
                  <h3>{group.title}</h3>
                </div>
                <div className="lane-items">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="content-band proof-band">
        <div className="proof-grid">
          <div className="proof-statement">
            <p className="eyebrow">
              <ChartNoAxesCombined size={18} aria-hidden="true" />
              What I bring
            </p>
            <h2>Fast learner, systems thinker, practical builder.</h2>
          </div>
          <div className="proof-points">
            <span>
              <Zap size={18} aria-hidden="true" />
              Converts ideas into working prototypes
            </span>
            <span>
              <Database size={18} aria-hidden="true" />
              Understands product data and SQL-backed decisions
            </span>
            <span>
              <MonitorSmartphone size={18} aria-hidden="true" />
              Cares about interfaces that are clear and usable
            </span>
          </div>
        </div>
      </section>

      <section className="content-band contact-band" id="contact">
        <div className="section-heading">
          <p className="eyebrow">
            <MapPin size={18} aria-hidden="true" />
            Nellore, Andhra Pradesh, India
          </p>
          <h2>Open to internships, collaborations, and useful product ideas.</h2>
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
