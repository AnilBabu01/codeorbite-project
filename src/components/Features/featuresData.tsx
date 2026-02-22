import {
  FaReact,
  FaNodeJs,
  FaLaravel,
  FaAws,
  FaPython,
  FaPhp,
  FaDocker,
} from "react-icons/fa";

import { SiNextdotjs, SiFlutter, SiReact, SiDevdotto } from "react-icons/si";

const featuresData = [
  {
    id: 1,
    icon: <SiReact />,
    title: "React JS",
    paragraph:
      "Building dynamic and high-performance user interfaces using modern React architecture.",
  },
  {
    id: 2,
    icon: <SiNextdotjs />,
    title: "Next.js",
    paragraph:
      "SEO-friendly, server-rendered and full-stack React applications with excellent performance.",
  },
  {
    id: 3,
    icon: <SiFlutter />,
    title: "Flutter",
    paragraph:
      "Cross-platform mobile applications with beautiful UI and native performance.",
  },
  {
    id: 4,
    icon: <FaReact />,
    title: "React Native",
    paragraph:
      "Native mobile apps for Android and iOS using a single JavaScript codebase.",
  },
  {
    id: 5,
    icon: <FaNodeJs />,
    title: "Node.js",
    paragraph:
      "Scalable backend APIs and real-time applications built with high efficiency.",
  },
  {
    id: 6,
    icon: <FaPython />,
    title: "Python",
    paragraph:
      "Powerful backend systems, automation tools, and AI-powered applications.",
  },
  {
    id: 7,
    icon: <FaPhp />,
    title: "PHP Laravel",
    paragraph:
      "Secure and structured backend development using Laravel framework.",
  },
  {
    id: 8,
    icon: <FaDocker />,
    title: "DevOps",
    paragraph:
      "CI/CD pipelines, containerization, automation, and infrastructure management.",
  },
  {
    id: 9,
    icon: <FaAws />,
    title: "AWS",
    paragraph:
      "Cloud infrastructure, scalable deployments, and high availability architecture.",
  },
];

export default featuresData;
