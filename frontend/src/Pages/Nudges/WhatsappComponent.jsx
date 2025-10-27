import {
    Box,
    Button,
    FormControl,
    FormLabel,
    MenuItem,
    Select,
    Stack,
    Typography,
    // InputLabel,
    // MenuItem,
    // Select,
    // Stack,
    // TextField,
} from "@mui/material";
import { theme } from "../../common_component/Theme";
import BackupSharpIcon from '@mui/icons-material/BackupSharp';
import { useRef, useState } from "react";

export default function WhatsappComponent() {
    const [documentType, setDocumentType] = useState('');
    const [changedocumentType, setChangedocumentType] = useState('');

    const handleDocumentTypeChange = (e) => {
        const type = e.target.value;
        setDocumentType(type);
        setChangedocumentType(type);
    };

    const fileInputRef = useRef(null);
    const [selectedFileName, setSelectedFileName] = useState('');

    const handleUploadClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFileName(file.name);
        }
    };

    const uploadFiles = () => {
        setSelectedFileName('')
    }

    return (
        <>

            <Stack direction={'row'} spacing={2} mb={'20px'}>
                <FormControl sx={{ mb: '4px', width: '100%' }}>
                    <FormLabel sx={{ fontSize: '16px', color: '#6b6b6b', fontWeight: '600', mb: '6px' }}>Group Id</FormLabel>
                    <input
                        style={{ borderRadius: '6px', padding: 5, height: '35px' }}
                        placeholder="Enter group id"

                    />
                </FormControl>
                <FormControl sx={{ mb: '4px', width: '100%' }}>
                    <FormLabel sx={{ fontSize: '16px', color: '#6b6b6b', fontWeight: '600', mb: '6px' }}>Document type</FormLabel>
                    <Select
                        style={{ borderRadius: '6px', padding: 5, height: '50px' }}
                        value={documentType}
                        onChange={handleDocumentTypeChange}
                    >
                        <MenuItem value="Pdf">Pdf </MenuItem>
                        <MenuItem value="Excel">Excel</MenuItem>
                        <MenuItem value="Image">Image</MenuItem>
                    </Select>
                </FormControl>
            </Stack>



            {changedocumentType === '' ?
                ''
                :
                <Box display={'flex'} justifyContent={'center'}>
                    <FormControl sx={{ mb: '4px', width: '100%', cursor: 'pointer' }} >
                        <FormLabel sx={{ fontSize: '16px', color: '#6b6b6b', fontWeight: '600', mb: '6px' }}>
                            Upload {changedocumentType}
                        </FormLabel>
                        <Box border={'2px dashed #6b6b6b'} borderRadius={'10px'} sx={{ bgcolor: '#F3F4FF', padding: 2, mb: '12px' }}>
                            <Box onClick={handleUploadClick}>
                                <Box display={"flex"} justifyContent={'center'}>
                                    <BackupSharpIcon sx={{ color: theme.background, fontSize: '3rem', mb: '12px' }} />
                                </Box>
                                <Box mb={'10px'} display={"flex"} justifyContent={'center'}>
                                    <Box>
                                        <Typography sx={{ color: '#000', fontSize: '18px', fontWeight: '600' }}>
                                            {selectedFileName || 'Drag & Drop Your File Here'}
                                        </Typography>

                                        <Typography sx={{ color: '#858585', fontSize: '14px', fontWeight: '600', textAlign: 'center' }}>
                                            Upload file in {changedocumentType}
                                        </Typography>

                                    </Box>
                                </Box>



                                <input
                                    type="file"
                                    style={{ display: 'none' }}
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                />
                            </Box>

                            <Box display={"flex"} justifyContent={'center'}>
                                <Button sx={{ bgcolor: selectedFileName ? theme.background : '#D3D3D3', pointerEvents: !selectedFileName ? 'none' : '', color: '#fff', width: '20%' }} onClick={uploadFiles}>
                                    Upload
                                </Button>
                            </Box>
                        </Box>
                    </FormControl>
                </Box>

            }



            <FormControl sx={{ mb: '4px', width: '100%' }}>
                <FormLabel sx={{ fontSize: '16px', color: '#6b6b6b', fontWeight: '600', mb: '6px' }}>Description</FormLabel>
                <textarea
                    style={{ height: '100px', borderRadius: '6px', padding: 5, }}
                    placeholder="Enter description..."

                />
            </FormControl>

            <Stack spacing={2} direction="row" mt={"15px"} justifyContent={'center'} >
                <Button sx={{ bgcolor: theme.background, color: '#fff', width: '20%' }}>Send</Button>
                <Button sx={{ bgcolor: theme.background, color: '#fff', width: '20%' }}>Reset</Button>
            </Stack>
        </>
    );
}
