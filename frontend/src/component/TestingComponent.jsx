import { Box, Typography } from "@mui/material";
import React, { useState } from "react";
import DynamicImageFormControl from "./DynamicImageFormControl";
import API from "../call_api/BaseURL";
export default function TestingComponent() {
  const [selectedImage, setSelectedImage] = useState(
    `${API.assetPath}assets/images/NoImageFound.jpg`
  );
  const [Imagesnew, setImagesnew] = useState();
  const [type, setType] = useState("");
  //   const { isOpen, onOpen, onClose } = useDisclosure();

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
    // onOpen();
  };

  const handleUpdatDocumentDetails = async () => {
    // setIsLoading(true);
    // const formData = new FormData();
    // formData.append("image", Imagesnew);
    // const params = `?lead_id=${item?.lead_id}&&type=${type}`;
    // try {
    //   const response = await axios.post(API.SearchHandler + params, formData, {
    //     headers: {
    //       "Content-Type": "multipart/form-data",
    //     },
    //   });
    //   console.log(response);
    //   if (response.data.status == true) {
    //     // onClose();
    //     // setIsLoading(false);
    //     // Show a success toast
    //     // toast({
    //     //   title: "Success",
    //     //   position: "top-right",
    //     //   description: response.data.message,
    //     //   status: "success",
    //     //   duration: 5000,
    //     //   isClosable: true,
    //     // });
    //     // setIsLoading(false);
    //   } else {
    //     // setIsLoading(false);
    //     // Handle specific server error
    //     // toast({
    //     //   title: "Error",
    //     //   position: "top-right",
    //     //   description: response.data.message,
    //     //   status: "error",
    //     //   duration: 5000,
    //     //   isClosable: true,
    //     // });
    //     // setIsLoading(false);
    //   }
    // } catch (error) {
    //   //   setIsLoading(false);
    //   //   toast({
    //   //     title: "Error",
    //   //     position: "top-right",
    //   //     description:
    //   //       "An unexpected error occurred while updating Employee Documents.",
    //   //     status: "error",
    //   //     duration: 5000,
    //   //     isClosable: true,
    //   //   });
    //   //   setIsLoading();
    //   //   false;
    // }
  };
  const item = {
    clinvest_id: "232",
    clidata_date: "0000-00-00",
    product: "1",
    subservice: "1",
    pname: "adarsh",
    lead_id: "328112",
    emi: "",
    mop: "",
    roi: "",
    frequency: "",
    loan_amount: "500000",
    wnbp: "2500",
    loan_source: "Client",
    loan_sharing: "No",
    loanpercentage: "0",
    loanename_cpname: "",
    loan_empcode: "11113",
    loannominee: "xyz",
    loanrelation: "Mother",
    loannominee_contact: "9991645830",
    adhaar_no: "12334567812",
    pancard_no: "123455667",
    acc_no: "12345677",
    ifsc_no: "hdfc000436",
    branch: "patna",
    pan: "328112_pancard.pdf",
    aadhar: "328112_aadharfront.pdf",
    aadharb: "328112_aadharback.docx",
    ecs: "",
    cheque: "328112_cancelcheque.docx",
    incomedoc: "328112_incomedocument.pdf",
    ecsdoc: "328112_ecsdocs.pdf",
    local_add_proof: "",
    current_loan_doc: "",
    form16: "",
    property_paper: "",
    passport_size_photo: "",
    coapplicant_photo: "",
    work_exp_letter: "",
    bankstatement: "",
    partner_deed: "",
    moa: "",
    aoa: "",
    service_charge: "",
    service_charge_amount: "",
    shareholding_pattern: "",
    company_pancard: "",
    shop_license: "",
    approval: "No",
    sanction: "",
    sanction_amount: "",
    disbursement: "",
    rts_system: "",
    bank_name: "",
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
        <Typography
          color={"#000"}
          fontSize={"16px"}
          fontStyle={"normal"}
          lineHeight={"normal"}
          fontWeight={"600"}
          TypographyAlign={"center"}
          mb={"23px"}
          mt={"12px"}
        >
          DOCUMENTS DETAILS
        </Typography>

        <Box p={3}>
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            flexDirection={["column", "row"]}
          >
            <DynamicImageFormControl
              label="Adhar Card Front"
              imagePath={item?.aadhar}
              imageType="af"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="Adhar Card Back"
              imagePath={item?.aadharb}
              imageType="ab"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="Cheque Leaf"
              imagePath={item?.cheque}
              imageType="cl"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="Pan Card"
              imagePath={item?.pan}
              imageType="pc"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="ECS Document"
              imagePath={item?.ecsdoc}
              imageType="bs"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
            <DynamicImageFormControl
              label="ECS Document"
              imagePath={item?.incomedoc}
              imageType="bs"
              isPDF={isPDF}
              getImagePath={getImagePath}
              handleUpdateClick={handleUpdateClick}
            />
          </Box>
        </Box>

        {/* <Modal isOpen={isOpen} onClose={onClose} size={"xl"}>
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
        </Modal> */}
      </Box>
    </>
  );
}
