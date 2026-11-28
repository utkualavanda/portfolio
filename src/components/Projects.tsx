import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Project } from "../data/portfolio";
import Section from "./Section";

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects" title="Projects">
      <Grid container spacing={3}>
        {projects.map((project) => (
          <Grid key={project.title} size={{ xs: 12, sm: 6 }}>
            <Card
              component="article"
              sx={{ height: "100%", display: "flex", flexDirection: "column" }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" component="h3" gutterBottom>
                  {project.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {project.description}
                </Typography>
                <Stack direction="row" useFlexGap spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
                  {project.tags.map((tag) => (
                    <Chip key={tag} label={tag} size="small" color="primary" variant="outlined" />
                  ))}
                </Stack>
              </CardContent>
              {(project.repo || project.demo) && (
                <CardActions sx={{ px: 2, pb: 2 }}>
                  {project.repo && (
                    <Button
                      size="small"
                      startIcon={<GitHubIcon />}
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Code
                    </Button>
                  )}
                  {project.demo && (
                    <Button
                      size="small"
                      startIcon={<LaunchIcon />}
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo
                    </Button>
                  )}
                </CardActions>
              )}
            </Card>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
