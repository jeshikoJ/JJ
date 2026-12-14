/* DevOps, Cloud & Development Stack for Jeshiko J */

export type Tool = {
  name: string;
  group:
    | "Cloud & Servers"
    | "CI/CD & IaC"
    | "Containers & Monitoring"
    | "Development";
  src?: string;
  mono?: string;
  color?: string;
};

export const TOOLS: Tool[] = [
  /* — Cloud & Servers — */
  { name: "AWS (EC2 · VPC · IAM)", group: "Cloud & Servers", mono: "AWS", color: "#FF9900" },
  { name: "Azure Linux & NSG", group: "Cloud & Servers", mono: "Az", color: "#0078D4" },
  { name: "Linux (Ubuntu)", group: "Cloud & Servers", mono: "Lx", color: "#FCC624" },
  { name: "Apache / Nginx", group: "Cloud & Servers", mono: "Proxy", color: "#009639" },
  { name: "PM2", group: "Cloud & Servers", mono: "PM2", color: "#2B037A" },
  { name: "UFW & HTTPS / TLS", group: "Cloud & Servers", mono: "SSL", color: "#00AA3C" },

  /* — CI/CD & IaC — */
  { name: "Jenkins & Jenkinsfile", group: "CI/CD & IaC", mono: "JK", color: "#D24939" },
  { name: "GitHub Actions", group: "CI/CD & IaC", mono: "GA", color: "#2088FF" },
  { name: "Git & GitHub Webhooks", group: "CI/CD & IaC", mono: "Git", color: "#F05032" },
  { name: "Terraform", group: "CI/CD & IaC", mono: "TF", color: "#844FBA" },
  { name: "CloudFormation", group: "CI/CD & IaC", mono: "CFN", color: "#FF9900" },
  { name: "Ansible", group: "CI/CD & IaC", mono: "An", color: "#EE0000" },

  /* — Containers & Monitoring — */
  { name: "Docker & Compose", group: "Containers & Monitoring", mono: "DK", color: "#2496ED" },
  { name: "Kubernetes", group: "Containers & Monitoring", mono: "K8s", color: "#326CE5" },
  { name: "Prometheus", group: "Containers & Monitoring", mono: "Pr", color: "#E6522C" },
  { name: "Grafana", group: "Containers & Monitoring", mono: "Gr", color: "#F46800" },
  { name: "AWS CloudWatch", group: "Containers & Monitoring", mono: "CW", color: "#FF9900" },
  { name: "Xvfb / noVNC", group: "Containers & Monitoring", mono: "VNC", color: "#0072E3" },

  /* — Development — */
  { name: "Python", group: "Development", mono: "Py", color: "#3776AB" },
  { name: "Node.js", group: "Development", mono: "Node", color: "#339933" },
  { name: "Bash / Shell", group: "Development", mono: "Sh", color: "#4EAA25" },
  { name: "Django & Flask", group: "Development", mono: "Dj", color: "#092E20" },
  { name: "MongoDB", group: "Development", mono: "MDB", color: "#47A248" },
  { name: "YAML / HTML / CSS", group: "Development", mono: "YAML", color: "#AB54F7" },
];
