import React, { useState } from 'react'
import { Checkbox, Box, Button, Stack, Table, TableBody, TableCell, TableContainer, TableRow, Typography, FormControlLabel, CircularProgress } from '@mui/material'
import AbcIcon from '@mui/icons-material/Abc';
import InsertInvitationRoundedIcon from '@mui/icons-material/InsertInvitationRounded';
import MoneyRoundedIcon from '@mui/icons-material/MoneyRounded';
import CreditCardRoundedIcon from '@mui/icons-material/CreditCardRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import CreditScoreRoundedIcon from '@mui/icons-material/CreditScoreRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import ShareLocationRoundedIcon from '@mui/icons-material/ShareLocationRounded';
import PhoneInTalkRoundedIcon from '@mui/icons-material/PhoneInTalkRounded';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import KeyboardDoubleArrowDownRoundedIcon from '@mui/icons-material/KeyboardDoubleArrowDownRounded';
import CurrencyRupeeRoundedIcon from '@mui/icons-material/CurrencyRupeeRounded';
import ControlCameraIcon from '@mui/icons-material/ControlCamera';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ConfigNav from '../../../../../common_component/ConfigNav';
import { theme } from '../../../../../common_component/Theme';

export default function FormFieldConfigDataImport() {

    const [isLoading, setIsLoading] = useState(false)

    const [box1Content, setBox1Content] = useState([
        { label: 'Name', type: 'Text', },
        { label: 'Income', type: 'Number', },
        { label: 'phone', type: 'Number', },
        { label: 'DOB', type: 'Date', },
    ]);



    const handleIconClick = (index) => {
        const tempContent = [...box1Content];
        console.log(tempContent.length - 1);
        if (index > 0) {
            [tempContent[index], tempContent[index - 1]] = [tempContent[index - 1], tempContent[index]];
        } else if (index < tempContent.length - 1) {
            [tempContent[index], tempContent[index + 1]] = [tempContent[index + 1], tempContent[index]];
        }
        setBox1Content(tempContent);
    };

    const deletData = (index) => {
        setTimeout(() => {
            const alldata = [...box1Content];
            alldata.splice(index, 1)
            console.log('alldata', alldata);
        }, 1000)
        setIsLoading(true);

    }


    return (


        <>
            <Box bgcolor={'#F3F4FF'}>

                <ConfigNav />
                <Stack direction={'row'} spacing={1} ml={'10px'} mr={'10px'}>

                    <Box

                        width={'30%'}
                        height={'86vh'}

                    >
                        <Box display='flex' justifyContent='center'>
                            <Button sx={{ bgcolor: theme.background, color: '#fff', width: '60%', }}>Add new</Button>
                        </Box>


                        <Box p={2} >

                            <Stack direction={'row'} justifyContent={'center'} flexWrap={'wrap'} >

                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'}>
                                    <Stack direction={'row'} >
                                        <AbcIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Text</Typography>
                                    </Stack>
                                </Box>

                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'} mb={'10px'}>
                                    <Stack direction={'row'} spacing={1}>

                                        <InsertInvitationRoundedIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>DOB</Typography>
                                    </Stack>
                                </Box>
                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'} mb={'10px'}>
                                    <Stack direction={'row'} spacing={1}>

                                        <MoneyRoundedIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Number</Typography>
                                    </Stack>
                                </Box>
                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'} >
                                    <Stack direction={'row'} spacing={1}>

                                        <CreditCardRoundedIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Adhaar</Typography>
                                    </Stack>
                                </Box>
                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'} mb={'10px'}>
                                    <Stack direction={'row'} spacing={1}>

                                        <CalendarMonthRoundedIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Date</Typography>
                                    </Stack>
                                </Box>
                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'}>
                                    <Stack direction={'row'} spacing={1}>

                                        <CreditScoreRoundedIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Pan</Typography>
                                    </Stack>
                                </Box>
                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'} mb={'10px'}>
                                    <Stack direction={'row'} spacing={1}>

                                        <AccessTimeRoundedIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Time</Typography>
                                    </Stack>
                                </Box>
                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'}>
                                    <Stack direction={'row'} spacing={1}>

                                        <ShareLocationRoundedIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Loacation</Typography>
                                    </Stack>
                                </Box>
                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'}>
                                    <Stack direction={'row'} spacing={1}>

                                        <PhoneInTalkRoundedIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Phone</Typography>
                                    </Stack>
                                </Box>
                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'} mb={'10px'}>
                                    <Stack direction={'row'} spacing={1}>

                                        <MailOutlineRoundedIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Email</Typography>
                                    </Stack>
                                </Box>
                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'}>
                                    <Stack direction={'row'} spacing={1}>

                                        <KeyboardDoubleArrowDownRoundedIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Dropdown</Typography>
                                    </Stack>
                                </Box>
                                <Box border={'0.5px solid #6b6b6b'} borderRadius={'6px'} p={0.2} width={'150px'} height={'30px'} mr={'10px'}>
                                    <Stack direction={'row'} spacing={1}>

                                        <CurrencyRupeeRoundedIcon sx={{ color: theme.background }} />
                                        <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Currency</Typography>
                                    </Stack>
                                </Box>



                            </Stack>



                        </Box>

                    </Box>



                    <Box boxShadow={
                        "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;"
                    }
                        width={'68%'}
                        p={1}
                        borderRadius={'10px'}
                        bgcolor={'#fff'}                    >


                        <Stack direction={'row'} spacing={2} justifyContent='end'>
                            <Button sx={{ bgcolor: theme.background, color: '#fff', width: "15%" }}>Save</Button>
                            <Button sx={{ bgcolor: theme.background, color: '#fff', width: "15%" }}>Discard</Button>
                        </Stack>

                        <Box mb={'20px'}>
                            <Typography fontSize={'20px'} fontWeight={'600'} color={'#000'} mb={-0.7}>Field Configuration</Typography>
                            <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'}>Manage your module field configurations</Typography>
                        </Box>

                        <Box sx={{
                            overflowY: 'auto', height: '50vh', "&::-webkit-scrollbar": {
                                width: "8px",
                                display:'none'
                            }, "&::-webkit-scrollbar-thumb": {
                                backgroundColor: 'theme.background',
                                borderRadius: "8px",
                            }, "&::-webkit-scrollbar-track": {
                                backgroundColor: "#f1f1f1",
                            },
                        }}>
                            <Box p={2} borderRadius={'10px'}>
                                <Typography fontSize={'16px'} fontWeight={'600'} color={"#6b6b6b"}>Lead Basic Info</Typography>
                                {box1Content.map((item, index) => (
                                    <TableContainer
                                        key={index}
                                        sx={{ boxShadow: 'rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;', bgcolor: '#F3F4FF', mb: '10px', transition: 'transform 0.5s ease-in -out' }}
                                    >
                                        <Table>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell>
                                                        <Box onClick={() => handleIconClick(index)}>
                                                            <ControlCameraIcon sx={{ cursor: 'pointer' }} />
                                                        </Box>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Typography fontSize={'14px'} fontWeight={'600'}>{item.label}</Typography>
                                                    </TableCell>
                                                    <TableCell>{item.type}</TableCell>
                                                    <TableCell>
                                                        <FormControlLabel control={<Checkbox />} label="Mandatory" />
                                                    </TableCell>
                                                    <TableCell>
                                                        <FormControlLabel control={<Checkbox />} label="Editable" />
                                                    </TableCell>
                                                    <TableCell>
                                                        {isLoading ?
                                                            <Box key={index}>
                                                                <CircularProgress />
                                                            </Box> :
                                                            <Box onClick={() => deletData(index)}>
                                                                <DeleteOutlineIcon sx={{ color: '#d11a2a', cursor: 'pointer' }} />
                                                            </Box>}

                                                    </TableCell>
                                                </TableRow>
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                ))}

                                
                            </Box>
                        </Box>


                    </Box>



                </Stack >


            </Box >





        </>
    )
}






