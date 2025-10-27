import React, { useState, useCallback, useMemo, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Box,
  Collapse,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip,
  Tooltip,
  Fade,
} from "@mui/material";
import {
  Groups3 as OverviewIcon,
  Campaign as ReportsIcon,
  PlaylistAddCheck as ActivitiesIcon,
  LocalActivity as ConcernsIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Lock as LockIcon,
  LockOpen as LockOpenIcon,
  ExpandLess,
  ExpandMore,
  Inventory as InventoryIcon,
  PregnantWoman as PreSalesIcon,
  PostAdd as PostSalesIcon,
  People as ChannelPartnerIcon,
  Assessment as ProductivityIcon,
  List as ActivityListIcon,
  BugReport as TicketIcon,
  Business as SalesProcessIcon,
  Circle as DotIcon,
} from "@mui/icons-material";
import Cookies from "js-cookie";
import { styled } from "@mui/material/styles";

// Hooks
import { useFinalDataContext } from "../../Pages/PreSales/PresalesComponent/preSales_Context/FinalDataContext";
import { theme } from "../../common_component/Theme";
import {
  isManager,
  user,
  userInfo,
} from "../../common_component/CurrentUserDetails";
import API from "../../call_api/BaseURL";
import LogoutLogo from "./LogoutLogo";
import satyamSmallLogo from "./Partnership Announcement- Satyam Realty_small.png";
import satyamLogo from "./Partnership Announcement- Satyam Realty.png";

// Local Storage Keys
const STORAGE_KEYS = {
  SIDEBAR_COLLAPSED: "sidebar_collapsed",
  SIDEBAR_LOCKED: "sidebar_locked",
  OPEN_SUB_MENU: "open_sub_menu",
  OPEN_SUB_SUB_MENU: "open_sub_sub_menu",
};

// Local Storage Utilities
const getStorageItem = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage for key ${key}:`, error);
    return defaultValue;
  }
};

const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage for key ${key}:`, error);
  }
};

// Styled Components
const SidebarContainer = styled("nav")(({ theme, isCollapsed }) => ({
  // position: "fixed",
  top: 0,
  left: 0,
  height: "100vh",
  width: isCollapsed ? "72px" : "280px",
  background: "linear-gradient(135deg, #6E76E5 0%, #6E76E5 100%)",
  backdropFilter: "blur(20px)",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  overflowX: "hidden",
  overflowY: "auto",
  zIndex: 1200,
  display: "flex",
  flexDirection: "column",
  boxShadow:
    "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
  // border: "1px solid rgba(255, 255, 255, 0.18)",
  "&::-webkit-scrollbar": {
    width: "none",
  },
  "&::-webkit-scrollbar-track": {
    background: "transparent",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "rgba(255, 255, 255, 0.3)",
    borderRadius: "4px",
    "&:hover": {
      background: "rgba(255, 255, 255, 0.5)",
    },
  },
}));

const LogoContainer = styled(Box)(({ isCollapsed }) => ({
  padding: "24px 20px",
  borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
  display: "flex",
  alignItems: "center",
  justifyContent: isCollapsed ? "center" : "space-between",
  minHeight: "88px",
  background: "rgba(255, 255, 255, 0.05)",
  backdropFilter: "blur(10px)",
}));

const MenuList = styled(List)({
  flex: 1,
  padding: "20px 12px",
  display: "flex",
  flexDirection: "column",
  gap: "4px",
});

const MenuItem = styled(ListItemButton)(({ theme, active }) => ({
  borderRadius: "16px",
  margin: "2px 0",
  padding: "14px 16px",
  backgroundColor: active ? "rgba(255, 255, 255, 0.15)" : "transparent",
  backdropFilter: active ? "blur(10px)" : "none",
  color: active ? "#ffffff" : "rgba(255, 255, 255, 0.9)",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: active ? 0 : "-100%",
    width: "4px",
    height: "100%",
    background: "linear-gradient(45deg, #ffffff, #f0f0f0)",
    transition: "left 0.3s ease",
    borderRadius: "0 4px 4px 0",
  },
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    transform: "translateX(4px)",
    "& .MuiListItemIcon-root": {
      transform: "scale(1.1)",
    },
  },
  "&:active": {
    transform: "translateX(2px) scale(0.98)",
  },
}));

const SubMenuItem = styled(ListItemButton)(({ theme, active, depth = 1 }) => ({
  borderRadius: "12px",
  margin: "2px 0",
  padding: `8px 16px 8px ${32 + depth * 16}px`,
  backgroundColor: active ? "rgba(255, 255, 255, 0.12)" : "transparent",
  color: active ? "#ffffff" : "rgba(255, 255, 255, 0.8)",
  transition: "all 0.25s ease-in-out",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    left: active ? "20px" : "16px",
    top: "50%",
    transform: "translateY(-50%)",
    width: active ? "3px" : "1px",
    height: active ? "70%" : "40%",
    background: active
      ? "linear-gradient(45deg, #ffffff, #f0f0f0)"
      : "rgba(255, 255, 255, 0.3)",
    borderRadius: "2px",
    transition: "all 0.3s ease",
  },
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    "&::before": {
      width: "3px",
      height: "60%",
      background: "rgba(255, 255, 255, 0.6)",
    },
  },
}));

const FooterContainer = styled(Box)({
  padding: "20px 16px",
  borderTop: "1px solid rgba(255, 255, 255, 0.1)",
  background: "rgba(255, 255, 255, 0.05)",
  backdropFilter: "blur(10px)",
});

const ModernChip = styled(Chip)(({ theme }) => ({
  height: "20px",
  fontSize: "10px",
  fontWeight: 600,
  backgroundColor: "rgba(255, 255, 255, 0.2)",
  color: "#ffffff",
  "& .MuiChip-label": {
    padding: "0 6px",
  },
}));

const LockButton = styled(IconButton)(({ locked }) => ({
  color: locked ? "#ffd700" : "rgba(255, 255, 255, 0.7)",
  backgroundColor: locked
    ? "rgba(255, 215, 0, 0.1)"
    : "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(10px)",
  transition: "all 0.3s ease",
  border: `1px solid ${
    locked ? "rgba(255, 215, 0, 0.3)" : "rgba(255, 255, 255, 0.2)"
  }`,
  "&:hover": {
    backgroundColor: locked
      ? "rgba(255, 215, 0, 0.2)"
      : "rgba(255, 255, 255, 0.15)",
    transform: "scale(1.05)",
  },
}));

// Configuration
const MENU_CONFIG = {
  OVERVIEW: {
    id: "overview",
    label: "Overview",
    icon: OverviewIcon,
    requiredRole: "Admin",
    badge: "New",
    items: [
      { path: "/dashboard", label: "Analytics" },
      { path: "/agentOverview", label: "Leads Dashboard" },
      // { path: "/customer", label: "Customer" },
    ],
  },
  SALES_PROCESS: {
    id: "sales_process",
    label: "Sales Process",
    icon: SalesProcessIcon,
    items: [
      {
        path: "/preSales",
        label: "Pre Sales",
        icon: PreSalesIcon,
        excludeRoles: ["Post Sales"],
      },
      {
        path: "/brokersList",
        label: "Brokers List",
        icon: ChannelPartnerIcon,
        excludeRoles: ["Post Sales"],
      },
      {
        id: "inventory",
        label: "Inventory",
        icon: InventoryIcon,
        requiredRole: "Admin",
        isSubmenu: true,
        items: [
          { path: "/inventory/propertyGrid", label: "Property List" },
          { path: "/inventory/addProject", label: "Add Project" },
        ],
      },
      {
        path: "/postSales",
        label: "Post Sales",
        icon: PostSalesIcon,
        excludeRoles: ["Pre Sales"],
      },
    ],
  },
  ACTIVITIES: {
    id: "activities",
    label: "Activities",
    icon: ActivitiesIcon,
    requiredRole: "Admin",
    items: [
      { path: "/productivity", label: "Productivity", icon: ProductivityIcon },
      { path: "/activitylist", label: "Activity List", icon: ActivityListIcon },
    ],
  },
  // REPORTS: {
  //   id: "reports",
  //   label: "Reports",
  //   icon: ReportsIcon,
  //   path: "/reports",
  //   requiredRole: "Admin",
  // },
  // CONCERNS: {
  //   id: "concerns",
  //   label: "Concerns",
  //   icon: ConcernsIcon,
  //   items: [
  //     { path: "/RaiseTicket", label: "Raise a Ticket", icon: TicketIcon },
  //   ],
  // },
  KYC: {
    id: "kyc",
    label: "KYC Management",
    icon: ReportsIcon,
    path: "/kyc",
    requiredRole: "Admin",
  },
};

// Utility Functions
const getUserInfo = () => {
  try {
    return JSON.parse(userInfo);
  } catch (error) {
    console.error("Error parsing user info:", error);
    return { department: "" };
  }
};

const hasAccess = (item, userDepartment) => {
  if (item.requiredRole && userDepartment !== item.requiredRole) return false;
  if (item.excludeRoles && item.excludeRoles.includes(userDepartment))
    return false;
  return true;
};

// Sub Components
const LogoSection = ({ isCollapsed, onToggleLock, isLocked }) => (
  <LogoContainer isCollapsed={isCollapsed}>
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <img
        src={`${isCollapsed ? satyamSmallLogo : satyamLogo}`}
        alt="Uponly Technologies"
        style={{
          width: isCollapsed ? "60px" : "150px",
          // width: "auto",
          filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.3))",
        }}
      />
    </Box>
    {!isCollapsed && (
      <Tooltip title={isLocked ? "Unlock Sidebar" : "Lock Sidebar"}>
        <LockButton onClick={onToggleLock} locked={isLocked} size="small">
          {isLocked ? (
            <LockIcon fontSize="small" />
          ) : (
            <LockOpenIcon fontSize="small" />
          )}
        </LockButton>
      </Tooltip>
    )}
  </LogoContainer>
);

const MenuItemComponent = ({
  config,
  isCollapsed,
  isActive,
  hasSubmenu,
  isOpen,
  onToggle,
  userDepartment,
}) => {
  const Icon = config.icon;

  if (!hasAccess(config, userDepartment)) return null;

  const content = (
    <>
      <ListItemIcon
        sx={{
          color: "inherit",
          minWidth: "40px",
          transition: "transform 0.3s ease",
        }}
      >
        <Icon />
      </ListItemIcon>
      {!isCollapsed && (
        <>
          <ListItemText
            primary={
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {config.label}
                </Typography>
                {config.badge && (
                  <ModernChip label={config.badge} size="small" />
                )}
              </Box>
            }
          />
          {hasSubmenu && (
            <Box
              sx={{
                transition: "transform 0.3s ease",
                transform: isOpen ? "rotate(0deg)" : "rotate(-90deg)",
              }}
            >
              <ExpandLess />
            </Box>
          )}
        </>
      )}
    </>
  );

  if (config.path) {
    return (
      <Tooltip title={isCollapsed ? config.label : ""} placement="right">
        <Link
          to={`${API.routerLink}${config.path}`}
          style={{ textDecoration: "none" }}
        >
          <MenuItem active={isActive}>{content}</MenuItem>
        </Link>
      </Tooltip>
    );
  }

  return (
    <Tooltip title={isCollapsed ? config.label : ""} placement="right">
      <MenuItem onClick={onToggle} active={isActive}>
        {content}
      </MenuItem>
    </Tooltip>
  );
};

const SubMenuComponent = ({
  items,
  isCollapsed,
  activeLink,
  userDepartment,
  openSubmenu,
  onToggleSubmenu,
  depth = 1,
}) => {
  if (isCollapsed) return null;

  return (
    <Box sx={{ ml: depth === 1 ? 1 : 0 }}>
      {items.map((item) => {
        if (!hasAccess(item, userDepartment)) return null;

        if (item.isSubmenu) {
          return (
            <Box key={item.id}>
              <SubMenuItem
                onClick={() => onToggleSubmenu(item.id)}
                depth={depth}
                sx={{
                  justifyContent: "space-between",
                  "&:hover .expand-icon": {
                    transform: "scale(1.1)",
                  },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <ListItemIcon sx={{ color: "inherit", minWidth: "32px" }}>
                    <item.icon sx={{ fontSize: "18px" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography variant="body2" sx={{ fontSize: "13px" }}>
                        {item.label}
                      </Typography>
                    }
                  />
                </Box>
                <Box
                  className="expand-icon"
                  sx={{
                    transition: "transform 0.3s ease",
                    transform:
                      openSubmenu === item.id
                        ? "rotate(0deg)"
                        : "rotate(-90deg)",
                  }}
                >
                  <ExpandLess sx={{ fontSize: "16px" }} />
                </Box>
              </SubMenuItem>
              <Collapse in={openSubmenu === item.id}>
                <Fade in={openSubmenu === item.id}>
                  <Box>
                    <SubMenuComponent
                      items={item.items}
                      isCollapsed={isCollapsed}
                      activeLink={activeLink}
                      userDepartment={userDepartment}
                      openSubmenu={openSubmenu}
                      onToggleSubmenu={onToggleSubmenu}
                      depth={depth + 1}
                    />
                  </Box>
                </Fade>
              </Collapse>
            </Box>
          );
        }

        return (
          <Link
            key={item.path}
            to={`${API.routerLink}${item.path}`}
            style={{ textDecoration: "none" }}
          >
            <SubMenuItem
              active={activeLink === `${API.routerLink}${item.path}`}
              depth={depth}
            >
              {item.icon ? (
                <ListItemIcon sx={{ color: "inherit", minWidth: "32px" }}>
                  <item.icon sx={{ fontSize: "16px" }} />
                </ListItemIcon>
              ) : (
                <ListItemIcon sx={{ color: "inherit", minWidth: "32px" }}>
                  <DotIcon sx={{ fontSize: "8px" }} />
                </ListItemIcon>
              )}
              <ListItemText
                primary={
                  <Typography variant="body2" sx={{ fontSize: "13px" }}>
                    {item.label}
                  </Typography>
                }
              />
            </SubMenuItem>
          </Link>
        );
      })}
    </Box>
  );
};

const LogoutDialog = ({ open, onClose, onConfirm }) => (
  <Dialog
    open={open}
    onClose={onClose}
    maxWidth="sm"
    fullWidth
    PaperProps={{
      sx: {
        borderRadius: "24px",
        p: 3,
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        color: "#ffffff",
      },
    }}
    BackdropProps={{
      sx: {
        backdropFilter: "blur(8px)",
        backgroundColor: "rgba(0, 0, 0, 0.4)",
      },
    }}
  >
    <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
      <Box
        sx={{
          p: 2,
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
        }}
      >
        <LogoutLogo width="50px" height="50px" />
      </Box>
    </Box>
    <DialogTitle
      sx={{
        textAlign: "center",
        color: "#ffffff",
        fontWeight: 600,
        fontSize: "24px",
        pb: 1,
      }}
    >
      Leaving so soon?
    </DialogTitle>
    <DialogContent sx={{ pb: 3 }}>
      <Typography
        sx={{
          textAlign: "center",
          color: "rgba(255, 255, 255, 0.8)",
          fontSize: "16px",
          lineHeight: 1.5,
        }}
      >
        You'll need to sign in again to access your dashboard and continue where
        you left off.
      </Typography>
    </DialogContent>
    <DialogActions sx={{ gap: 2, px: 3, pb: 2 }}>
      <Button
        onClick={onClose}
        variant="outlined"
        fullWidth
        sx={{
          borderRadius: "12px",
          border: "2px solid rgba(255, 255, 255, 0.3)",
          color: "#ffffff",
          fontWeight: 600,
          py: 1.5,
          "&:hover": {
            border: "2px solid rgba(255, 255, 255, 0.5)",
            background: "rgba(255, 255, 255, 0.1)",
          },
        }}
      >
        Stay Here
      </Button>
      <Button
        onClick={onConfirm}
        variant="contained"
        fullWidth
        sx={{
          borderRadius: "12px",
          background: "linear-gradient(45deg, #ff6b6b, #ff8e8e)",
          fontWeight: 600,
          py: 1.5,
          boxShadow: "0 4px 20px rgba(255, 107, 107, 0.4)",
          "&:hover": {
            background: "linear-gradient(45deg, #ff5252, #ff7979)",
            boxShadow: "0 6px 25px rgba(255, 107, 107, 0.6)",
          },
        }}
      >
        Sign Out
      </Button>
    </DialogActions>
  </Dialog>
);

// Main Component
const NewSidebar = () => {
  const location = useLocation();
  const { clearSessionStorage } = useFinalDataContext();

  // Local state management with localStorage persistence
  const [isSidebarClosed, setIsSidebarClosed] = useState(() =>
    getStorageItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, true)
  );

  const [lock, setLock] = useState(() =>
    getStorageItem(STORAGE_KEYS.SIDEBAR_LOCKED, false)
  );

  const [openSubMenu, setOpenSubMenu] = useState(() =>
    getStorageItem(STORAGE_KEYS.OPEN_SUB_MENU, null)
  );

  const [openSubSubMenu, setOpenSubSubMenu] = useState(() =>
    getStorageItem(STORAGE_KEYS.OPEN_SUB_SUB_MENU, null)
  );

  const [openDialog, setOpenDialog] = useState(false);
  const [activeLink] = useState(location.pathname);

  const userInfo = useMemo(() => getUserInfo(), []);
  const { department } = userInfo;

  // Sync state with localStorage
  useEffect(() => {
    setStorageItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, isSidebarClosed);
  }, [isSidebarClosed]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.SIDEBAR_LOCKED, lock);
  }, [lock]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.OPEN_SUB_MENU, openSubMenu);
  }, [openSubMenu]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.OPEN_SUB_SUB_MENU, openSubSubMenu);
  }, [openSubSubMenu]);

  // Event Handlers
  const handleMouseEnter = useCallback(() => {
    if (!lock) {
      setIsSidebarClosed(false);
      setOpenSubMenu(null);
    }
  }, [lock]);

  const handleMouseLeave = useCallback(() => {
    if (!lock) {
      setIsSidebarClosed(true);
      setOpenSubMenu(null);
    }
  }, [lock]);

  const handleToggleLock = useCallback(() => {
    setLock(!lock);
  }, [lock]);

  const handleMenuToggle = useCallback(
    (menuId) => {
      if (openSubMenu === menuId) {
        setOpenSubMenu(null);
      } else {
        setOpenSubMenu(menuId);
        if (isSidebarClosed) {
          setIsSidebarClosed(false);
        }
      }
    },
    [openSubMenu, isSidebarClosed]
  );

  const handleSubmenuToggle = useCallback(
    (submenuId) => {
      setOpenSubSubMenu(openSubSubMenu === submenuId ? null : submenuId);
    },
    [openSubSubMenu]
  );

  const handleLogout = useCallback(async () => {
    try {
      // Clear all localStorage data related to sidebar
      Object.values(STORAGE_KEYS).forEach((key) => {
        localStorage.removeItem(key);
      });

      Cookies.remove("user_data");
      clearSessionStorage();
      setOpenDialog(false);

      // Add loading state or redirect animation here
      await new Promise((resolve) => setTimeout(resolve, 500));
      window.location.href = API.routerLink;
    } catch (error) {
      console.error("Logout error:", error);
    }
  }, [clearSessionStorage]);

  const handleLogoutClick = useCallback(() => {
    setOpenDialog(true);
  }, []);

  const handleCloseDialog = useCallback(() => {
    setOpenDialog(false);
  }, []);

  return (
    <>
      <SidebarContainer
        isCollapsed={isSidebarClosed}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        role="navigation"
        aria-label="Main navigation"
      >
        <LogoSection
          isCollapsed={isSidebarClosed}
          onToggleLock={handleToggleLock}
          isLocked={lock}
        />

        <MenuList>
          {Object.values(MENU_CONFIG).map((menuConfig) => {
            if (!hasAccess(menuConfig, department)) return null;

            const hasSubmenu = Boolean(menuConfig.items);
            const isOpen = openSubMenu === menuConfig.id;
            const isActive = menuConfig.path
              ? activeLink === `${API.routerLink}${menuConfig.path}`
              : isOpen;

            return (
              <Box key={menuConfig.id}>
                <MenuItemComponent
                  config={menuConfig}
                  isCollapsed={isSidebarClosed}
                  isActive={isActive}
                  hasSubmenu={hasSubmenu}
                  isOpen={isOpen}
                  onToggle={() => handleMenuToggle(menuConfig.id)}
                  userDepartment={department}
                />
                {hasSubmenu && (
                  <Collapse in={isOpen && !isSidebarClosed} timeout={300}>
                    <Fade in={isOpen && !isSidebarClosed}>
                      <Box>
                        <SubMenuComponent
                          items={menuConfig.items}
                          isCollapsed={isSidebarClosed}
                          activeLink={activeLink}
                          userDepartment={department}
                          openSubmenu={openSubSubMenu}
                          onToggleSubmenu={handleSubmenuToggle}
                        />
                      </Box>
                    </Fade>
                  </Collapse>
                )}
              </Box>
            );
          })}
        </MenuList>

        <FooterContainer>
          {/* Configuration */}
          {department === "Admin" && (
            <Tooltip
              title={isSidebarClosed ? "Configuration" : ""}
              placement="right"
            >
              <Link
                to={`${API.routerLink}/configuration`}
                style={{ textDecoration: "none" }}
              >
                <MenuItem
                  active={activeLink === `${API.routerLink}/configuration`}
                >
                  <ListItemIcon sx={{ color: "inherit", minWidth: "40px" }}>
                    <SettingsIcon />
                  </ListItemIcon>
                  {!isSidebarClosed && <ListItemText primary="Configuration" />}
                </MenuItem>
              </Link>
            </Tooltip>
          )}

          {/* Logout */}
          <Tooltip title={isSidebarClosed ? "Logout" : ""} placement="right">
            <MenuItem onClick={handleLogoutClick}>
              <ListItemIcon sx={{ color: "inherit", minWidth: "40px" }}>
                <LogoutIcon />
              </ListItemIcon>
              {!isSidebarClosed && <ListItemText primary="Logout" />}
            </MenuItem>
          </Tooltip>

          {/* Company Info */}
          {!isSidebarClosed && (
            <Fade in={!isSidebarClosed}>
              <Box
                sx={{
                  textAlign: "center",
                  mt: 3,
                  p: 2,
                  borderRadius: "16px",
                  background: "rgba(255, 255, 255, 0.05)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <img
                  src={`${API.assetPath}assets/images/Uponly-Technologies-icon.png`}
                  alt="Uponly Technologies"
                  style={{
                    height: "28px",
                    marginBottom: "8px",
                    filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))",
                  }}
                />
                <Typography
                  variant="caption"
                  display="block"
                  sx={{
                    color: "rgba(255, 255, 255, 0.7)",
                    fontSize: "11px",
                    fontWeight: 500,
                  }}
                >
                  Powered by
                </Typography>
                <Typography
                  variant="caption"
                  display="block"
                  sx={{
                    color: "#ffffff",
                    fontWeight: 600,
                    fontSize: "12px",
                  }}
                >
                  Uponly Technology
                </Typography>
              </Box>
            </Fade>
          )}
        </FooterContainer>
      </SidebarContainer>

      <LogoutDialog
        open={openDialog}
        onClose={handleCloseDialog}
        onConfirm={handleLogout}
      />
    </>
  );
};

export default NewSidebar;
