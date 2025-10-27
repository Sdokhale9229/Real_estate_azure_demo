import { Box, Stack, Typography, Avatar, AvatarGroup } from "@mui/material";
import API from "../../../../call_api/BaseURL";
export default function StraightCardComponent() {
  return (
    <>
      <Box
        bgcolor={"#FFFFFF"}
        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        mr={"3px"}
        padding={2}
        borderRadius={"6px"}
        mb={"3px"}
        width={"8%"}
      >
        <Stack
          direction={"column"}
          alignItems={"center"}
          height={"100vh"}
          justifyContent={"space-between"}
          mt={"100%"}
        >
          <Box>
            <Box display="flex" justifyContent="center" alignItems="center">
              <Box border={"0.3px solid #858585"} p={0.7} borderRadius={"50%"}>
                <Box
                  border={"0.5px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
                  <Box
                    bgcolor="#FFD41D"
                    borderRadius="50%"
                    height="40px"
                    width="40px"
                    color="#fff"
                    fontWeight="600"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    10k
                  </Box>
                </Box>
              </Box>
            </Box>
            <Typography
              fontSize={"14px"}
              fontWeight={"600"}
              textAlign={"center"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              Follow-Ups
            </Typography>
          </Box>

          <Box>
            <Box display="flex" justifyContent="center" alignItems="center">
              <Box border={"0.3px solid #858585"} p={0.7} borderRadius={"50%"}>
                <Box
                  border={"0.5px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
                  <Box
                    bgcolor="#37CD2A"
                    borderRadius="50%"
                    height="40px"
                    width="40px"
                    color="#fff"
                    fontWeight="600"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    5k
                  </Box>
                </Box>
              </Box>
            </Box>
            <Typography
              fontSize={"14px"}
              fontWeight={"600"}
              textAlign={"center"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              Assign F2F
            </Typography>
          </Box>

          <Box>
            <Box display="flex" justifyContent="center" alignItems="center">
              <Box border={"0.3px solid #858585"} p={0.7} borderRadius={"50%"}>
                <Box
                  border={"0.5px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
                  <Box
                    bgcolor="#FF0000"
                    borderRadius="50%"
                    height="40px"
                    width="40px"
                    color="#fff"
                    fontWeight="600"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    10k
                  </Box>
                </Box>
              </Box>
            </Box>
            <Typography
              fontSize={"14px"}
              textAlign={"center"}
              fontWeight={"600"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              Negative Response
            </Typography>
          </Box>

          <Box>
            <AvatarGroup
              renderSurplus={(surplus) => (
                <span>+{surplus.toString()[0]}k</span>
              )}
              total={51}
            >
              <Avatar
                alt="Remy Sharp"
                src={`${API.assetPath}assets/images/Ellipse 48.png`}
              />
            </AvatarGroup>

            <Typography
              fontSize={"14px"}
              textAlign={"center"}
              fontWeight={"600"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              Active Agents
            </Typography>
          </Box>
        </Stack>
      </Box>
    </>
  );
}
