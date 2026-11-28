import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Experience as ExperienceItem } from "../data/portfolio";
import Section from "./Section";

export default function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <Section id="experience" title="Experience">
      <Stack component="ol" spacing={4} sx={{ listStyle: "none", m: 0, p: 0 }}>
        {items.map((item) => (
          <Box
            component="li"
            key={`${item.company}-${item.role}`}
            sx={{ pl: 3, borderLeft: 2, borderColor: "primary.main" }}
          >
            <Typography variant="overline" color="text.secondary">
              {item.period}
            </Typography>
            <Typography variant="h6" component="h3">
              {item.role} · {item.company}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
              {item.summary}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Section>
  );
}
