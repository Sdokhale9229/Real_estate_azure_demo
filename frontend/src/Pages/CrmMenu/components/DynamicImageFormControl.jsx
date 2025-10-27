import React from "react";
import { Box, Button, FormControl, FormLabel } from "@mui/material";
import { BsFillEyeFill } from "react-icons/bs";
import { FaRegEdit } from "react-icons/fa";
import VisibilitySharpIcon from "@mui/icons-material/VisibilitySharp";
import DownloadForOfflineSharpIcon from "@mui/icons-material/DownloadForOfflineSharp";
import CreateSharpIcon from "@mui/icons-material/CreateSharp";
import { theme } from "../../../common_component/Theme";

const DynamicImageFormControl = ({
  label,
  imagePath,
  imageType,
  isPDF,
  getImagePath,
  handleUpdateClick,
}) => {
  const openImageInNewTab = (path) => {
    window.open(path, "_blank");
  };

  return (
    <FormControl sx={{ mb: 2 }}>
      <Box
        // bgcolor={"#F3F4FF"}
        p={1.5}
        sx={{
          borderRadius: "12px",
          width: "250px",
          mb: "8px",
        }}
      >
        <Box
          sx={{
            // border: `1px dashed ${theme.background}`,
            p: "5px",
            borderRadius: "12px",
            height: "210px",
          }}
        >
          {imagePath && (
            <Box
              sx={{
                justifyContent: "center",
                width: "130px",
                height: "130px",
                position: "relative",
              }}
            >
              {isPDF(getImagePath(imagePath)) ? (
                <>
                  <iframe
                    src={getImagePath(imagePath)}
                    title="PDF Preview"
                    width="100%"
                    height="100%"
                  />
                  <Button
                    sx={{
                      height: "20px",
                      width: "10px",
                      backgroundColor: "green.500",
                      color: "white",
                      position: "absolute",
                      bottom: 0,
                      right: 0,
                      zIndex: 1,
                      p: 2,
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUpdateClick(getImagePath(imagePath), imageType);
                    }}
                  >
                    <DownloadForOfflineSharpIcon
                      sx={{
                        fontSize: {
                          xl: "25px",
                          lg: "24px",
                          md: "22px",
                          sm: "20px",
                          xs: "21px",
                        },
                        color: "#6E76E5",
                      }}
                    />
                  </Button>
                  <Button
                    sx={{
                      height: "20px",
                      width: "20px",
                      backgroundColor: "green.500",
                      color: "white",
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      zIndex: 1,
                      borderRadius: "4px 0 0 0",
                      p: 2,
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      openImageInNewTab(getImagePath(imagePath));
                    }}
                  >
                    <DownloadForOfflineSharpIcon
                      sx={{
                        fontSize: {
                          xl: "25px",
                          lg: "24px",
                          md: "22px",
                          sm: "20px",
                          xs: "21px",
                        },
                        color: "#6E76E5",
                      }}
                    />
                  </Button>
                </>
              ) : (
                <>
                  <FormControl>
                    <FormLabel
                      sx={{
                        fontSize: "16px",
                        fontWeight: "600",
                        color: "#000",
                      }}
                    >
                      {label}
                    </FormLabel>

                    <Box
                      bgcolor={"#F3F4FF"}
                      p={1.5}
                      sx={{
                        borderRadius: "12px",
                        width: "250px",
                        mb: "8px",
                      }}
                    >
                      <Box
                        bgcolor={"#fff"}
                        sx={{
                          border: `1px dashed ${theme.background}`,
                          p: "5px",
                          borderRadius: "12px",
                          height: "210px",
                        }}
                      >
                        <Box
                          display={"flex"}
                          justifyContent={"space-between"}
                          sx={{ p: "2px", mb: "4px" }}
                        >
                          <Box>
                            <Box
                              sx={{
                                color: theme.background,
                                cursor: "pointer",
                              }}
                              // onClick={() => {
                              //   editModalOpen(value.img);
                              // }}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleUpdateClick(
                                  getImagePath(imagePath),
                                  imageType
                                );
                              }}
                            >
                              {/* {value.editIcon} */}
                              <CreateSharpIcon
                                sx={{
                                  fontSize: {
                                    xl: "25px",
                                    lg: "24px",
                                    md: "22px",
                                    sm: "20px",
                                    xs: "21px",
                                  },
                                }}
                              />
                            </Box>
                          </Box>
                          <Box>
                            <Box sx={{ color: theme.background }}>
                              <a
                                // href={value.img}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openImageInNewTab(getImagePath(imagePath));
                                }}
                                download
                                style={{ color: theme.background }}
                              >
                                <DownloadForOfflineSharpIcon
                                  sx={{
                                    fontSize: {
                                      xl: "25px",
                                      lg: "24px",
                                      md: "22px",
                                      sm: "20px",
                                      xs: "21px",
                                    },
                                    cursor: "pointer",
                                  }}
                                />
                              </a>
                            </Box>
                          </Box>
                        </Box>

                        <Box
                          display={"flex"}
                          justifyContent={"center"}
                          sx={{ height: "120px" }}
                        >
                          <img
                            // src={value.img}
                            src={getImagePath(imagePath)}
                            alt="Preview"
                            style={{ width: "70%" }}
                            loading="lazy"
                          />
                        </Box>

                        <Box
                          display={"flex"}
                          justifyContent={"center"}
                          sx={{
                            mt: "10px",
                            alignItems: "center",
                          }}
                        >
                          <Button
                            // key={value.id}
                            sx={{
                              bgcolor: theme.background,
                              color: "#fff",
                              width: "50%",
                              ":hover": {
                                bgcolor: theme.background,
                              },
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUpdateClick(
                                getImagePath(imagePath),
                                imageType
                              );
                            }}
                            // onClick={() => viewModalOpen(value.img)}
                          >
                            View
                            <VisibilitySharpIcon
                              sx={{
                                fontSize: {
                                  xl: "20px",
                                  lg: "20px",
                                  md: "18px",
                                  sm: "16px",
                                  xs: "14px",
                                },
                                ml: "4px",
                              }}
                            />
                          </Button>
                        </Box>
                      </Box>
                    </Box>
                  </FormControl>
                </>
              )}
            </Box>
          )}
        </Box>
      </Box>
    </FormControl>
  );
};

export default DynamicImageFormControl;
