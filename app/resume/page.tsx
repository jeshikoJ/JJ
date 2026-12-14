import type { Metadata } from "next";
import ResumeView from "./ResumeView";

export const metadata: Metadata = {
  title: "Resume — Jeshiko J · DevOps Engineer & AWS Cloud Engineer",
  description:
    "Resume of Jeshiko J: DevOps Engineer & AWS Cloud Engineer with experience across AWS EC2, Azure Linux, Jenkins CI/CD, Docker, Kubernetes, Terraform, Ansible, and PM2.",
};

export default function ResumePage() {
  return <ResumeView />;
}
