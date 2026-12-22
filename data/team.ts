export type TeamLink = {
  kind: "website" | "github" | "linkedin" | "email" | "faculty" | "scholar";
  label: string;
  href: string;
};

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  links: TeamLink[];
};

export const teamMembers: TeamMember[] = [
  {
    name: "Uzair Ahmad",
    role: "Project Lead",
    image: "/images/team/uzair.png",
    links: [
      { kind: "website", label: "Website", href: "https://uzairahmad.vercel.app" },
      { kind: "github", label: "GitHub", href: "https://github.com/uzairtheahmad" },
      {
        kind: "linkedin",
        label: "LinkedIn",
        href: "https://linkedin.com/in/uzairtheahmad",
      },
      { kind: "email", label: "Email", href: "mailto:uzairkbrr@gmail.com" },
    ],
  },
  {
    name: "Saad Kabeer",
    role: "Model Training & Machine Learning",
    image: "/images/team/member1.png",
    links: [
      {
        kind: "website",
        label: "Website",
        href: "https://syedsaadkabeer.vercel.app/",
      },
      { kind: "github", label: "GitHub", href: "https://github.com/saadkabeer" },
      {
        kind: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/saad-kabeer",
      },
      { kind: "email", label: "Email", href: "mailto:syedsaadkabeer@gmail.com" },
    ],
  },
  {
    name: "Sanaullah",
    role: "Website Development",
    image: "/images/team/member2.png",
    links: [
      { kind: "website", label: "Website", href: "https://sanaullah04.github.io/" },
      { kind: "github", label: "GitHub", href: "https://github.com/SanaUllah04" },
      {
        kind: "linkedin",
        label: "LinkedIn",
        href: "https://linkedin.com/in/sanaullah-cs",
      },
      { kind: "email", label: "Email", href: "mailto:sanaullahofficial04@gmail.com" },
    ],
  },
  {
    name: "Dr. Muhammad Amin",
    role: "Project Supervisor",
    image: "/images/team/supervisor.jpg",
    links: [
      {
        kind: "faculty",
        label: "Faculty profile",
        href: "https://pwr.nu.edu.pk/faculty-profile/?id=4564",
      },
      {
        kind: "scholar",
        label: "Google Scholar",
        href: "https://scholar.google.com/citations?user=Eni7wG4AAAAJ&hl=en",
      },
      { kind: "email", label: "Email", href: "mailto:muhammad.amin@nu.edu.pk" },
    ],
  },
];
