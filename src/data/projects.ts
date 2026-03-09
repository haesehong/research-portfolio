export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  links: { label: string; url: string }[];
  image?: string;
  year: number;
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  abstract?: string;
  links: { label: string; url: string }[];
}

export const profile = {
  name: "Haesehong",
  nameKo: "해세홍",
  title: "AI / ML Researcher",
  tagline: "Exploring the frontiers of artificial intelligence and machine learning.",
  bio: `I am a researcher focused on advancing the boundaries of artificial intelligence and machine learning. My work spans deep learning, natural language processing, and computer vision, with a particular interest in building systems that are both powerful and interpretable.

I believe in open research and collaboration. When I'm not training models, you can find me contributing to open-source projects and mentoring the next generation of researchers.`,
  email: "hello@haesehong.dev",
  github: "https://github.com/haesehong",
  scholar: "https://scholar.google.com",
  twitter: "https://twitter.com/haesehong",
  linkedin: "https://linkedin.com/in/haesehong",
};

export const projects: Project[] = [
  {
    id: "neural-reasoning",
    title: "Neural Symbolic Reasoning",
    description:
      "A hybrid framework combining neural networks with symbolic logic for improved reasoning capabilities in language models. Achieves state-of-the-art on multiple benchmarks.",
    tags: ["NLP", "Reasoning", "Transformers"],
    links: [
      { label: "Paper", url: "#" },
      { label: "Code", url: "#" },
    ],
    year: 2024,
  },
  {
    id: "efficient-attention",
    title: "Efficient Sparse Attention",
    description:
      "Novel sparse attention mechanism that reduces computational complexity from O(n²) to O(n log n) while maintaining model quality. Enables training on sequences of 100K+ tokens.",
    tags: ["Efficiency", "Attention", "Scaling"],
    links: [
      { label: "Paper", url: "#" },
      { label: "Code", url: "#" },
      { label: "Demo", url: "#" },
    ],
    year: 2024,
  },
  {
    id: "multimodal-align",
    title: "Cross-Modal Alignment",
    description:
      "A contrastive learning approach for aligning representations across vision, language, and audio modalities. Enables zero-shot transfer across domains.",
    tags: ["Multimodal", "Contrastive Learning", "Vision"],
    links: [
      { label: "Paper", url: "#" },
      { label: "Code", url: "#" },
    ],
    year: 2023,
  },
  {
    id: "privacy-ml",
    title: "Privacy-Preserving ML",
    description:
      "Federated learning framework with differential privacy guarantees for training models on sensitive medical data without compromising patient privacy.",
    tags: ["Privacy", "Federated Learning", "Healthcare"],
    links: [
      { label: "Paper", url: "#" },
      { label: "Code", url: "#" },
    ],
    year: 2023,
  },
  {
    id: "gen-3d",
    title: "Generative 3D Scene Understanding",
    description:
      "Diffusion-based model for generating and understanding 3D scenes from single images, with applications in robotics and autonomous navigation.",
    tags: ["3D Vision", "Diffusion Models", "Robotics"],
    links: [
      { label: "Paper", url: "#" },
      { label: "Demo", url: "#" },
    ],
    year: 2023,
  },
  {
    id: "code-synthesis",
    title: "Neural Code Synthesis",
    description:
      "LLM-based system for generating verified, correct-by-construction code from natural language specifications using formal verification techniques.",
    tags: ["Code Generation", "Verification", "LLM"],
    links: [
      { label: "Paper", url: "#" },
      { label: "Code", url: "#" },
    ],
    year: 2022,
  },
];

export const publications: Publication[] = [
  {
    id: "pub-1",
    title: "Neural Symbolic Reasoning with Hybrid Architectures",
    authors: "Haesehong, J. Kim, S. Park",
    venue: "NeurIPS 2024",
    year: 2024,
    abstract:
      "We propose a hybrid neural-symbolic framework that integrates differentiable logic programming with transformer-based language models...",
    links: [
      { label: "PDF", url: "#" },
      { label: "arXiv", url: "#" },
    ],
  },
  {
    id: "pub-2",
    title: "Scaling Sparse Attention to 100K Tokens",
    authors: "Haesehong, M. Lee",
    venue: "ICML 2024",
    year: 2024,
    abstract:
      "We introduce a novel sparse attention pattern that achieves O(n log n) complexity while preserving the expressiveness of full attention...",
    links: [
      { label: "PDF", url: "#" },
      { label: "arXiv", url: "#" },
      { label: "Code", url: "#" },
    ],
  },
  {
    id: "pub-3",
    title: "Unified Cross-Modal Contrastive Alignment",
    authors: "Haesehong, Y. Chen, A. Patel",
    venue: "CVPR 2023",
    year: 2023,
    abstract:
      "A unified framework for learning aligned representations across vision, language, and audio modalities using a novel contrastive objective...",
    links: [
      { label: "PDF", url: "#" },
      { label: "arXiv", url: "#" },
    ],
  },
  {
    id: "pub-4",
    title: "Differentially Private Federated Learning for Clinical NLP",
    authors: "Haesehong, R. Wang, T. Nguyen",
    venue: "ACL 2023",
    year: 2023,
    abstract:
      "We present a federated learning approach with formal differential privacy guarantees for training clinical NLP models across hospital networks...",
    links: [
      { label: "PDF", url: "#" },
      { label: "arXiv", url: "#" },
    ],
  },
  {
    id: "pub-5",
    title: "Single-Image 3D Scene Generation via Conditioned Diffusion",
    authors: "Haesehong, L. Zhang",
    venue: "ICCV 2023",
    year: 2023,
    abstract:
      "A diffusion model conditioned on single RGB images for generating consistent 3D scene representations with applications in robotics...",
    links: [{ label: "PDF", url: "#" }],
  },
  {
    id: "pub-6",
    title: "Verified Code Generation from Natural Language Specifications",
    authors: "Haesehong, D. Brown, K. Yamamoto",
    venue: "AAAI 2022",
    year: 2022,
    abstract:
      "An LLM-based system that generates formally verified programs from natural language, leveraging SMT solvers for correctness guarantees...",
    links: [
      { label: "PDF", url: "#" },
      { label: "arXiv", url: "#" },
      { label: "Code", url: "#" },
    ],
  },
];
