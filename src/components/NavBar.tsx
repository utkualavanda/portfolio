import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import useScrollTrigger from "@mui/material/useScrollTrigger";
import { useState } from "react";
import { navItems } from "../data/navigation";
import ThemeToggle from "./ThemeToggle";

interface NavBarProps {
  name: string;
}

export default function NavBar({ name }: NavBarProps) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 16 });

  return (
    <>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          backdropFilter: "blur(8px)",
          backgroundColor: "rgba(var(--mui-palette-background-defaultChannel) / 0.8)",
          borderBottom: 1,
          borderColor: scrolled ? "divider" : "transparent",
        }}
      >
        <Container maxWidth="md">
          <Toolbar disableGutters component="nav" aria-label="Main">
            <Typography
              component="a"
              href="#top"
              variant="h6"
              sx={{ flexGrow: 1, fontWeight: 700, color: "inherit", textDecoration: "none" }}
            >
              {name}
            </Typography>
            <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 0.5 }}>
              {navItems.map((item) => (
                <Button key={item.href} href={item.href} color="inherit">
                  {item.label}
                </Button>
              ))}
            </Box>
            <ThemeToggle />
            <IconButton
              color="inherit"
              aria-label="Open navigation menu"
              onClick={() => setOpen(true)}
              sx={{ display: { sm: "none" } }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <List sx={{ width: 240 }}>
          {navItems.map((item) => (
            <ListItemButton
              key={item.href}
              component="a"
              href={item.href}
              onClick={() => setOpen(false)}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
}
