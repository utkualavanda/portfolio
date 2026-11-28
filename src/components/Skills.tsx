import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Section from "./Section";

export default function Skills({ skills }: { skills: Record<string, string[]> }) {
  return (
    <Section id="skills" title="Skills">
      <Stack spacing={3}>
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 700, mb: 1 }}>
              {group}
            </Typography>
            <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
              {items.map((skill) => (
                <Chip key={skill} label={skill} variant="outlined" />
              ))}
            </Stack>
          </div>
        ))}
      </Stack>
    </Section>
  );
}
