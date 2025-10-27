import { Button, Box } from "@mui/material";
import React from "react";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ExitToAppRoundedIcon from "@mui/icons-material/ExitToAppRounded";

const GroupedButton = ({
  isIcon,
  gridSpacing,
  container,
  direction,
  height,
  menu,
  currentMenuItem,
  handleClick,
}) => {
  const renderGroup = () => (
    <Box
      spacing={gridSpacing}
      container={container}
      direction={direction}
      height={height}
      display={"flex"}
      gap={2}
    >
      {menu.map((item, index) => (
        <Button
          variant={
            item.buttonContent === currentMenuItem ? "contained" : "outlined"
          }
          key={index}
          sx={{
            bgcolor: `${
              item.buttonContent === currentMenuItem ? "#6E76E5" : "#F3F4FF"
            }`,
          }}
          onClick={() => {
            handleClick(item.buttonContent);
          }}
        >
          {item.buttonContent}
        </Button>
      ))}
    </Box>
  );

  const renderGroupWithIcon = () => (
    <Box
      spacing={gridSpacing}
      container={container}
      direction={direction}
      height={height}
      display={"flex"}
      gap={3}
    >
      {menu.map((item, index) => (
        <Button
          variant={item.variant}
          key={index}
          sx={{ bgcolor: `${item.bgColor}` }}
          startIcon={
            item.startIcon === "ExitToAppRoundedIcon" ? (
              <ExitToAppRoundedIcon />
            ) : (
              <AddRoundedIcon />
            )
          }
        >
          {item.buttonContent}
        </Button>
      ))}
    </Box>
  );

  return isIcon ? renderGroupWithIcon() : renderGroup();
};

export default GroupedButton;
