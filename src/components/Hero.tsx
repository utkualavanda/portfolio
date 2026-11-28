import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Portfolio } from "../data/portfolio";
import SocialIcon from "./SocialIcon";

type HeroProps = Pick<Portfolio, "name" | "title" | "tagline" | "socials">;

export default function Hero({ name, title, tagline, socials }: HeroProps) {
  return (
    <Box component="header" id="top" sx={{ pt: { xs: 10, md: 16 }, pb: { xs: 8, md: 12 } }}>
      <Container maxWidth="md">
        <Typography variant="overline" color="primary" sx={{ fontWeight: 700, fontSize: "0.9rem" }}>
          {title}
        </Typography>
        <Typography variant="h1" component="h1" sx={{ mt: 1 }}>
          Hi, I&apos;m {name}.
        </Typography>
        <Typography variant="h5" component="p" color="text.secondary" sx={{ mt: 3, maxWidth: 600 }}>
          {tagline}
        </Typography>
        <Stack
          direction="row"
          useFlexGap
          spacing={2}
          sx={{ mt: 5, alignItems: "center", flexWrap: "wrap" }}
        >
          <Button variant="contained" size="large" href="#projects">
            View my work
          </Button>
          <Button variant="outlined" size="large" href="#contact">
            Get in touch
          </Button>
          <Stack direction="row" spacing={0.5}>
            {socials.map((social) => (
              <IconButton
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <SocialIcon icon={social.icon} />
              </IconButton>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
