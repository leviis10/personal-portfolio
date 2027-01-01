import {
  CloudflareIcon,
  DigitalOcean as DigitalOceanIcon,
  Express as ExpressIcon,
  FastifyIcon,
  Framer as FramerIcon,
  GithubIcon,
  GitIcon,
  Gitlab as GitlabIcon,
  GodaddyIcon,
  Java as JavaIcon,
  Jenkins as JenkinsIcon,
  Jira as JiraIcon,
  KafkaIcon,
  Kubernetes as KubernetesIcon,
  Laravel,
  Mysql as MysqlIcon,
  NextjsIcon,
  Oracle as OracleIcon,
  Php as PhpIcon,
  Postgresql as PostgresqlIcon,
  Prisma as PrismaIcon,
  RedisIcon,
  SpringIcon,
  TypescriptIcon,
} from "@dev.icons/react";

import Skill from "@/shared/types/experiences/Skill";

interface SkillIconProps {
  skill: Skill;
}

function SkillIcon({ skill }: SkillIconProps) {
  switch (skill) {
    case "java":
      return <JavaIcon alt="Java programming language Icon" size={32} />;

    case "kubernetes":
      return <KubernetesIcon alt="Kubernetes Icon" size={32} />;

    case "oracle":
      return <OracleIcon alt="Oracle Icon" size={32} />;

    case "redis":
      return <RedisIcon alt="Redis Icon" size={32} />;

    case "kafka":
      return <KafkaIcon alt="Kafka Icon" size={32} />;

    case "jenkins":
      return <JenkinsIcon alt="Jenkins Icon" size={32} />;

    case "git":
      return <GitIcon size={32} />;

    case "spring":
      return <SpringIcon size={32} />;

    case "php":
      return <PhpIcon size={32} />;

    case "laravel":
      return <Laravel size={32} />;

    case "mysql":
      return <MysqlIcon size={32} />;

    case "github":
      return <GithubIcon size={32} />;

    case "gitlab":
      return <GitlabIcon size={32} />;

    case "jira":
      return <JiraIcon size={32} />;

    case "typescript":
      return <TypescriptIcon size={32} />;

    case "nextjs":
      return <NextjsIcon size={32} />;

    case "framer":
      return <FramerIcon size={32} />;

    case "postgres":
      return <PostgresqlIcon size={32} />;

    case "cloudflare":
      return <CloudflareIcon size={32} />;

    case "digitalOcean":
      return <DigitalOceanIcon size={32} />;

    case "godaddy":
      return <GodaddyIcon size={32} />;

    case "express":
      return <ExpressIcon size={32} />;

    case "fastify":
      return <FastifyIcon size={32} />;

    case "prisma":
      return <PrismaIcon size={32} />;

    default:
      console.error(`'${skill}' icon is not defined yet`);
      return <></>;
  }
}

export default SkillIcon;
