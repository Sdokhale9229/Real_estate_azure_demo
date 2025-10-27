import React from "react";
import DynamicImageFormControl from "./DynamicImageFormControl";
import API from "../call_api/BaseURL";

export default function DocumentUpload() {
  const [selectedImage, setSelectedImage] = useState(
    `${API.assetPath}assets/images/NoImageFound.jpg`
  );
  const [Imagesnew, setImagesnew] = useState();
  const [type, setType] = useState("");
  const { isOpen, onOpen, onClose } = useDisclosure();

  function getImagePath(image) {
    return image == API.profileImgPath
      ? `${API.assetPath}assets/images/NoImageFound.jpg`
      : image;
  }

  const isPDF = (filePath) => {
    return filePath.toLowerCase().endsWith(".pdf");
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setImagesnew(selectedFile);
    const file = selectedFile;
    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateClick = (imageUrl, type) => {
    setSelectedImage(imageUrl);
    setType(type);
    onOpen();
  };

  const handleUpdatDocumentDetails = async () => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("image", Imagesnew);

    const params = `?lead_id=${item?.lead_id}&&type=${type}`;
    try {
      const response = await axios.post(
        API.edit_employee_document + params,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      // console.log(response);
      if (response.data.status == true) {
        onClose();

        // setIsLoading(false);

        // Show a success toast
        // toast({
        //   title: "Success",
        //   position: "top-right",
        //   description: response.data.message,
        //   status: "success",
        //   duration: 5000,
        //   isClosable: true,
        // });
        // setIsLoading(false);
      } else {
        // setIsLoading(false);
        // Handle specific server error
        // toast({
        //   title: "Error",
        //   position: "top-right",
        //   description: response.data.message,
        //   status: "error",
        //   duration: 5000,
        //   isClosable: true,
        // });
        // setIsLoading(false);
      }
    } catch (error) {
      //   setIsLoading(false);
      //   toast({
      //     title: "Error",
      //     position: "top-right",
      //     description:
      //       "An unexpected error occurred while updating Employee Documents.",
      //     status: "error",
      //     duration: 5000,
      //     isClosable: true,
      //   });
      //   setIsLoading();
      //   false;
    }
  };
  return (
    <>
      <Box
        border={"1px solid #6B6B6B"}
        borderRadius={"8px"}
        mt={"20px"}
        id="personalDetails"
        p={1}
      >
        <Text
          color={"#000"}
          fontSize={"16px"}
          fontStyle={"normal"}
          lineHeight={"normal"}
          fontWeight={"600"}
          textAlign={"center"}
          mb={"23px"}
          mt={"12px"}
        >
          DOCUMENTS DETAILS
        </Text>

        <Box p={3}>
          <HStack
            display={"flex"}
            justifyContent={"space-between"}
            flexDirection={["column", "row"]}
          >
            <DynamicImageFormControl
              label="Adhar Card Front"
              imagePath={adharCardFront}
              imageType="af"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="Adhar Card Back"
              imagePath={adharCardBack}
              imageType="ab"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="Cheque Leaf"
              imagePath={chequeLeaf}
              imageType="cl"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="Pan Card"
              imagePath={panCard}
              imageType="pc"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="Bank Statement"
              imagePath={bankStatement}
              imageType="bs"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
          </HStack>
          <HStack
            display={"flex"}
            justifyContent={"space-between"}
            flexDirection={["column", "row"]}
            mt={10}
            mb={10}
          >
            <DynamicImageFormControl
              label="PaySlip"
              imagePath={payslip}
              imageType="ps"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="Resignation Acceptance "
              imagePath={resignationProof}
              imageType="rap"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="Offer Letter"
              imagePath={offerLetter}
              imageType="ol"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="Eductional Certificate"
              imagePath={educationalCertificate}
              imageType="edu"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="PassportSize Photo"
              imagePath={passportPhoto}
              imageType="psp"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
          </HStack>
        </Box>

        <Modal isOpen={isOpen} onClose={onClose} size={"xl"}>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Update Image</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              {getImagePath(selectedImage) ? (
                <>
                  {isPDF(selectedImage) ? (
                    <iframe
                      src={getImagePath(selectedImage)}
                      title="PDF Preview"
                      width="100%"
                      height="500px"
                    />
                  ) : (
                    <Image
                      src={getImagePath(selectedImage)}
                      alt="Selected"
                      maxH="300px"
                      minH="200px"
                      minW="100%"
                      maxW="100%"
                      overflowY={"auto"}
                      mb={2}
                    />
                  )}
                </>
              ) : null}

              <Flex mt={"10px"} mb={"10px"}>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/,application/pdf"
                />
                <Button
                  maxH={"30px"}
                  colorScheme="green"
                  ml={"5px"}
                  onClick={() => {
                    handleUpdatDocumentDetails(getImagePath(selectedImage));
                  }}
                >
                  Update
                </Button>
              </Flex>
            </ModalBody>
          </ModalContent>
        </Modal>
      </Box>
    </>
  );
}
