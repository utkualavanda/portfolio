import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { SocialLink } from "../data/portfolio";
import Section from "./Section";
import SocialIcon from "./SocialIcon";

export default function Contact({ socials }: { socials: SocialLink[] }) {
  return (
    <Section id="contact" title="Contact">
      <Typography variant="body1" color="text.secondary" sx={{ fontSize: "1.1rem", mb: 3 }}>
        I&apos;m always happy to talk about new projects, opportunities or ideas. The best way to
        reach me is through one of the links below.
      </Typography>
      <Stack direction="row" useFlexGap spacing={2} sx={{ flexWrap: "wrap" }}>
        {socials.map((social) => (
          <Button
            key={social.href}
            variant="outlined"
            startIcon={<SocialIcon icon={social.icon} />}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {social.label}
          </Button>
        ))}
      </Stack>
    </Section>
  );
}
