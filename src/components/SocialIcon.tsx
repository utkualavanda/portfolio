import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import type { SocialLink } from "../data/portfolio";

const icons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: EmailIcon,
  x: XIcon,
} satisfies Record<SocialLink["icon"], unknown>;

export default function SocialIcon({ icon }: { icon: SocialLink["icon"] }) {
  const Icon = icons[icon];
  return <Icon />;
}
