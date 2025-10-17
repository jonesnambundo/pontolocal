
import { IconButton, Tooltip } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsIcon from "@mui/icons-material/Notifications";

export const Aside = () => {
  return (
    <aside className="hidden md:flex fixed left-0 top-16 bottom-0 w-20 bg-white shadow-md flex-col items-center py-6 z-10">
      <div className="flex flex-col items-center gap-6">
        <Tooltip title="Menu" placement="right">
          <IconButton size="large"><MenuIcon /></IconButton>
        </Tooltip>
        <Tooltip title="Home" placement="right">
          <IconButton size="large"><HomeIcon /></IconButton>
        </Tooltip>
        <Tooltip title="Negociações" placement="right">
          <IconButton size="large"><ShoppingCartIcon /></IconButton>
        </Tooltip>
      </div>

      <div className="flex flex-col items-center gap-6 mt-auto mb-2">
        <Tooltip title="Configurações" placement="right">
          <IconButton size="large"><SettingsIcon /></IconButton>
        </Tooltip>
        <Tooltip title="Notificações" placement="right">
          <IconButton size="large"><NotificationsIcon /></IconButton>
        </Tooltip>
      </div>
    </aside>
  );
};
