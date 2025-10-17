import { useState } from "react";
import {
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Switch,
  Tooltip,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Brightness2Icon from "@mui/icons-material/Brightness2";
import WbSunnyIcon from "@mui/icons-material/WbSunny";

export const Header = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openMenuPerfil = Boolean(anchorEl);
  const [openDrawer, setOpenDrawer] = useState(false);

  const toggleDrawer = (next: boolean) => () => setOpenDrawer(next);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white z-50 shadow-sm">
      <div className="md:hidden grid grid-cols-3 items-center h-16 px-4">
        <div className="justify-self-start">
          <IconButton aria-label="abrir menu" onClick={toggleDrawer(true)}>
            <MenuIcon />
          </IconButton>
        </div>

        <div className="justify-self-center">
          <img src="/Logo.png" alt="Logo" className="h-8 w-auto" />
        </div>

        <div className="justify-self-end flex items-center">
          <Tooltip title="Menu do usuário">
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <Avatar sx={{ bgcolor: "#728CCC", width: 32, height: 32 }}>
                J
              </Avatar>
            </IconButton>
          </Tooltip>
        </div>
      </div>

      <div className="hidden md:flex items-center justify-between h-16 px-6">
        <img src="/Logo.png" alt="Logo" className="w-[120px] h-auto" />

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2">
            <Brightness2Icon fontSize="small" sx={{ color: "#728CCC" }} />
            <Switch />
            <WbSunnyIcon fontSize="small" sx={{ color: "#728CCC" }} />
          </div>

          <div className="flex items-center gap-2">
            <Avatar sx={{ bgcolor: "#728CCC" }}>J</Avatar>
            <div className="leading-tight">
              <div className="text-sm font-semibold">João Silva</div>
              <div className="text-xs text-gray-500">Comerciante</div>
            </div>
            <Tooltip title="Menu do usuário">
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                <ExpandMoreIcon />
              </IconButton>
            </Tooltip>
          </div>
        </div>
      </div>

      <Menu
        anchorEl={anchorEl}
        open={openMenuPerfil}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem onClick={() => setAnchorEl(null)}>Meu Perfil</MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>Configurações</MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)} sx={{ color: "red" }}>
          Sair
        </MenuItem>
      </Menu>

      <Drawer anchor="left" open={openDrawer} onClose={toggleDrawer(false)}>
        <div
          className="w-72"
          role="presentation"
          onKeyDown={toggleDrawer(false)}
        >
          <div className="flex items-center justify-between px-4 h-16">
            <img src="/Logo.png" alt="Logo" className="h-8 w-auto" />
            <IconButton onClick={toggleDrawer(false)}>
              <MenuIcon />
            </IconButton>
          </div>
          <Divider />

          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brightness2Icon fontSize="small" sx={{ color: "#728CCC" }} />
              <span className="text-sm">Tema</span>
            </div>
            <Switch />
          </div>

          <Divider />

          <List className="text-sm">
            {["Negociações", "Vendas", "Meus Anúncios", "Avaliações"].map(
              (text) => (
                <ListItem key={text} disablePadding>
                  <ListItemButton onClick={toggleDrawer(false)}>
                    <ListItemText primary={text} />
                  </ListItemButton>
                </ListItem>
              )
            )}
          </List>
        </div>
      </Drawer>
    </header>
  );
};
