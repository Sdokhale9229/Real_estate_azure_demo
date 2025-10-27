import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Flex,
  Image,
  Checkbox,
} from "@chakra-ui/react";
import { AiFillEye } from "react-icons/ai";
import { BsFillEyeFill } from "react-icons/bs";
import { FaRegEdit } from "react-icons/fa";

const DynamicImageForm = ({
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
    <FormControl>
      <FormLabel
        color={"rgba(0, 0, 0, 0.68)"}
        fontSize={"15px"}
        fontStyle={"normal"}
        fontWeight={"600"}
        lineHeight={"normal"}
      >
        {label}&nbsp;
        <span style={{ color: "#FF0000" }}>*</span>
      </FormLabel>
      <Flex>
        {imagePath && (
          <Box
            justifyContent="center"
            width="130px"
            height="130px"
            position="relative"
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
                  h={"20px"}
                  w={"10px"}
                  bg="green.500"
                  color="white"
                  position="absolute"
                  bottom={0}
                  right={0}
                  zIndex={1}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUpdateClick(getImagePath(imagePath), imageType);
                  }}
                  p={2} // Adjust padding for better aesthetics
                >
                  <FaRegEdit size={20} /> {/* Adjust icon size as needed */}
                </Button>
                <Button
                  h="20px"
                  w="20px"
                  bg="green.500"
                  color="white"
                  position="absolute"
                  bottom={0}
                  left={0}
                  zIndex={1}
                  onClick={(e) => {
                    e.stopPropagation();
                    openImageInNewTab(getImagePath(imagePath));
                  }}
                  borderRadius="4px 0 0 0"
                  p={2} // Adjust padding for better aesthetics
                >
                  <BsFillEyeFill size={16} /> {/* Eye icon */}
                </Button>
              </>
            ) : (
              <>
                <Image
                  src={getImagePath(imagePath)}
                  alt="Preview"
                  maxH="130px"
                  minH="130px"
                  minW="130px"
                  maxW="130px"
                  mb={2}
                />
                <Button
                  h={"20px"}
                  w={"10px"}
                  bg="green.500"
                  color="white"
                  position="absolute"
                  bottom={0}
                  right={0}
                  zIndex={1}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUpdateClick(getImagePath(imagePath), imageType);
                  }}
                  p={2} // Adjust padding for better aesthetics
                >
                  <FaRegEdit size={20} /> {/* Adjust icon size as needed */}
                </Button>
                <Button
                  h="20px"
                  w="20px"
                  bg="green.500"
                  color="white"
                  position="absolute"
                  bottom={0}
                  left={0}
                  zIndex={1}
                  onClick={(e) => {
                    e.stopPropagation();
                    openImageInNewTab(getImagePath(imagePath));
                  }}
                  borderRadius="4px 0 0 0"
                  p={2} // Adjust padding for better aesthetics
                >
                  <BsFillEyeFill size={16} /> {/* Eye icon */}
                </Button>
              </>
            )}
          </Box>
        )}
      </Flex>
    </FormControl>
  );
};

export default DynamicImageForm;
