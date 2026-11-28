import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

const year = new Date().getFullYear();

export default function Footer({ name }: { name: string }) {
  return (
    <Box component="footer" sx={{ py: 4, borderTop: 1, borderColor: "divider" }}>
      <Container maxWidth="md">
        <Typography variant="body2" color="text.secondary">
          © {year} {name}. Built with React, MUI and Vite+.
        </Typography>
      </Container>
    </Box>
  );
}
