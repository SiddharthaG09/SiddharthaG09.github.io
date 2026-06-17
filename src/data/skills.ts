import type { SkillGroup } from './types'

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    skills: ['C++', 'C', 'Python', 'Rust', 'SystemVerilog', 'Verilog', 'RISC-V ASM', 'TypeScript', 'Java', 'CUDA', 'SQL'],
  },
  {
    label: 'Hardware & Systems',
    skills: ['SoC Design', 'Silicon Validation', 'RTL Verification', 'Embedded Systems', 'Xcelium', 'SimVision', 'Verilator', 'QEMU', 'Linux', 'Altium'],
  },
  {
    label: 'Infrastructure',
    skills: ['AWS', 'Kubernetes', 'Docker', 'React', 'FastAPI', 'CI/CD', 'Prometheus', 'Git'],
  },
  {
    label: 'AI / ML',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-Learn', 'LlamaIndex', 'LangChain', 'OpenAI API', 'OpenCV'],
  },
]
