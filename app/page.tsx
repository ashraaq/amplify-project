export default function Home() {
  const links = [
    {
      label: "GitHub",
      href: "https://github.com/ashraaq",
      icon: (
        <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .28.18.61.69.5A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
      ),
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ashraaq-khalid-fathi-almsiri-3a3673322/",
      icon: (
        <path d="M6.94 6.5a1.94 1.94 0 1 1 0-3.88 1.94 1.94 0 0 1 0 3.88ZM5.12 8.75h3.64V21H5.12V8.75ZM12.6 8.75h3.49v1.68h.05c.49-.92 1.68-1.9 3.46-1.9 3.7 0 4.38 2.44 4.38 5.6V21h-3.63v-6.14c0-1.46-.03-3.35-2.04-3.35-2.05 0-2.36 1.6-2.36 3.24V21H12.6V8.75Z" />
      ),
    },
    {
      label: "Email",
      href: "ashraaqalmsiri@gmail.com",
      icon: (
        <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.4 2 7.6 6.33L19.6 7H4.4ZM4 8.24V17h16V8.24l-7.4 6.17a1 1 0 0 1-1.2 0L4 8.24Z" />
      ),
    },
  ];

  const projects = [
    {
      name: "Multi-region infra on Terraform",
      description:
        "Reusable Terraform modules provisioning VPCs, autoscaling clusters, and load balancers across three AWS regions from a single config.",
      tags: ["Terraform", "AWS", "Kubernetes"],
      href: "https://github.com/your-username/project-one",
    },
    {
      name: "Zero-downtime deploy pipeline",
      description:
        "GitHub Actions pipeline with blue/green rollout and automatic rollback triggered by error-rate thresholds in production.",
      tags: ["CI/CD", "GitHub Actions", "Docker"],
      href: "https://github.com/your-username/project-two",
    },
 
  ];

  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-20 text-center">
        <img
          src="/aws.jpeg"
          alt="Ashraaq Almsiri"
          className="h-28 w-28 rounded-full object-cover ring-1 ring-neutral-200"
        />

        <h1 className="mt-6 text-2xl font-semibold tracking-tight">Ashraaq Almsiri</h1>

        <div className="mt-4 flex items-center gap-5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-neutral-400 transition-colors hover:text-neutral-900"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                {link.icon}
              </svg>
            </a>
          ))}
        </div>

        <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-500">
          Cloud engineer focused on building infrastructure that scales cleanly and stays up.
          I work with Terraform, CloudFormation, and CI/CD pipelines to turn manual ops into
          reliable, automated systems.
        </p>
      </div>

      <div className="mx-auto max-w-2xl px-6 pb-24">
        <h2 className="text-sm font-medium uppercase tracking-wide text-neutral-400">
          Projects
        </h2>

        <div className="mt-6 flex flex-col divide-y divide-neutral-200">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-6 first:pt-0"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-neutral-900 transition-colors group-hover:text-neutral-500">
                  {project.name}
                </h3>
                <span className="text-neutral-300 transition-colors group-hover:text-neutral-500">
                  →
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                {project.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}