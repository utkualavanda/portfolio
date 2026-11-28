import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Section from "./Section";

export default function About({ paragraphs }: { paragraphs: string[] }) {
  return (
    <Section id="about" title="About">
      <Stack spacing={2}>
        {paragraphs.map((text) => (
          <Typography key={text} variant="body1" color="text.secondary" sx={{ fontSize: "1.1rem" }}>
            {text}
          </Typography>
        ))}
      </Stack>
    </Section>
  );
}
