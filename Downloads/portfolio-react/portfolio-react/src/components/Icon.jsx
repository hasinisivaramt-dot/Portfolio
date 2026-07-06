import {
  GraduationCap, FolderGit2, Briefcase, Zap, Award, TrendingUp,
  Lightbulb, Sparkles, Rocket, Users, MapPin, Mail, Brain, Clock,
  Terminal, Globe, Server, Database, Wrench, Github, Linkedin,
  Phone, Trophy, BadgeCheck, ExternalLink, ArrowRight, ArrowUpRight,
  Sun, Moon, Menu, X, ChevronUp, Code2, Cpu, Cloud, Building2,
  CircuitBoard, CheckCircle2,
} from 'lucide-react'

const map = {
  graduationCap: GraduationCap,
  folderGit: FolderGit2,
  briefcase: Briefcase,
  zap: Zap,
  award: Award,
  trendingUp: TrendingUp,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
  rocket: Rocket,
  users: Users,
  mapPin: MapPin,
  mail: Mail,
  brain: Brain,
  clock: Clock,
  terminal: Terminal,
  globe: Globe,
  server: Server,
  database: Database,
  wrench: Wrench,
  github: Github,
  linkedin: Linkedin,
  phone: Phone,
  trophy: Trophy,
  badgeCheck: BadgeCheck,
  externalLink: ExternalLink,
  arrowRight: ArrowRight,
  arrowUpRight: ArrowUpRight,
  sun: Sun,
  moon: Moon,
  menu: Menu,
  close: X,
  chevronUp: ChevronUp,
  code: Code2,
  cpu: Cpu,
  cloud: Cloud,
  building: Building2,
  circuit: CircuitBoard,
  check: CheckCircle2,
}

export default function Icon({ name, size = 18, strokeWidth = 1.8, className = '' }) {
  const Cmp = map[name]
  if (!Cmp) return null
  return <Cmp size={size} strokeWidth={strokeWidth} className={className} />
}
