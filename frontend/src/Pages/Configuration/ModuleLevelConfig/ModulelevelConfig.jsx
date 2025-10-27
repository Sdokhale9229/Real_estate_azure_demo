import React from 'react'
import { Box, Stack, Typography, Drawer, Button, FormControl, FormLabel, Select, MenuItem } from '@mui/material'
import LeaderboardIcon from '@mui/icons-material/Leaderboard';
import GroupsIcon from '@mui/icons-material/Groups';
import LaptopChromebookIcon from '@mui/icons-material/LaptopChromebook';
import { theme } from '../../../common_component/Theme';
import { Link } from 'react-router-dom';
import ControlPointIcon from '@mui/icons-material/ControlPoint';
import HandshakeIcon from '@mui/icons-material/Handshake';
import API from '../../../call_api/BaseURL';



export default function ModulelevelConfig() {
    const [open, setOpen] = React.useState(false);

    const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
    };
    return (
        <>
            <Box mb={'30px'}>
                <Typography fontSize={'16px'} fontWeight={'600'} color={'#6b6b6b'}>Module Level Config</Typography>
                <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'}>Manage your module config and settings</Typography>
            </Box>


            <Box bgcolor={'#FFFFFF'} borderRadius={'12px'}>
                <Stack direction={'row'} spacing={2} justifyContent={'space-between'}>
                    <Box color={theme.background} >
                        <LeaderboardIcon />
                    </Box>
                    <Box width={'75%'}

                        sx={{ cursor: 'pointer' }}>
                        <Link to={API.routerLink + "/lmsconfig"} style={{ textDecoration: 'none' }}>
                            <Typography fontSize={'17PX'} fontWeight={'600'} color={'#6b6b6b'} mb={-0.7}>LMS</Typography>
                            <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'}>Lead</Typography>
                        </Link>

                    </Box>

                    <Box color={theme.background} >
                        <GroupsIcon />
                    </Box>
                    <Box width={"75%"}
                        sx={{ cursor: "pointer" }}
                    >
                        <Link to={API.routerLink + "/crm"} style={{ textDecoration: 'none' }}>
                            <Typography fontSize={'20PX'} fontWeight={'600'} color={'#6b6b6b'} mb={-0.7}>CRM</Typography>

                            <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'}>Crm</Typography>
                        </Link>
                    </Box >
                    <Box color={theme.background}   >
                        <LaptopChromebookIcon />
                    </Box>
                    <Box width={'75%'}>

                        <Typography fontSize={'20PX'} fontWeight={'600'} color={'#6b6b6b'} mb={-0.7}>HRMS</Typography>

                        <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'}>Hrms</Typography>

                    </Box>
                    <Box color={theme.background}   >
                        <HandshakeIcon />
                    </Box>

                    <Box width={"75%"}

                        sx={{ cursor: "pointer" }}
                    >

                        <Link to={API.routerLink + "/partnerConfig"} style={{ textDecoration: 'none' }}>
                            <Typography fontSize={'20PX'} fontWeight={'600'} color={'#6b6b6b'} mb={-0.7}>PARTNER</Typography>

                            <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'}>Partner</Typography>
                        </Link>

                    </Box>


                </Stack >



                <Box onClick={toggleDrawer(true)}>
                    <Stack direction={'row'} spacing={1} mt={'20px'}>
                        <Box border={''}>
                            <ControlPointIcon sx={{ fontSize: '25px', color: theme.background }} />
                        </Box>
                        <Typography fontSize={'20px'} fontWeight={'600'} color={'#6b6b6b'} sx={{ cursor: 'pointer' }} mb={-0.9}>Add Module</Typography>
                    </Stack>
                    <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'} ml={'34px'}>Add new module</Typography>

                </Box>
            </Box >


            <Drawer anchor="right" open={open} onClose={toggleDrawer(false)} >

                <Box width={'400px'}>
                    <Stack direction={'row'} justifyContent={'space-between'} p={1}>
                        <Typography sx={{ fontSize: '18px', fontWeight: '600', color: '#6b6b6b', mt: '8px' }}>Add Module</Typography>
                        <Stack direction={'row'} spacing={2}>
                            <Button sx={{ bgcolor: theme.background, color: '#fff' }}>Save</Button>
                            <Button sx={{ bgcolor: 'transparent', color: '#000', border: '0.5px solid #000' }}>Discard</Button>
                        </Stack>
                    </Stack>

                    <Box border={'0.5px solid #838383'} mt={'10px'} />


                    <Box p={2}>
                        <Typography fontSize={'16px'} fontWeight={'600'} color={'#6b6b6b'} mb={'20px'}>Basic information</Typography>
                        <FormControl sx={{ mb: '20px' }}>
                            <FormLabel sx={{ fontSize: '14px', fontWeight: '600', color: '#6b6b6b', mb: '10px' }}>Module Name <span style={{ color: 'red' }}>*</span></FormLabel>

                            <input
                                placeholder='Module  name'
                                style={{ width: '300px', height: '30px', paddingLeft: '10px' }}

                            />
                        </FormControl>

                        <FormControl sx={{ mb: '20px' }}>
                            <FormLabel sx={{ fontSize: '14px', fontWeight: '600', color: '#6b6b6b', mb: '10px' }}>Module Code <span style={{ color: 'red' }}>*</span></FormLabel>

                            <input
                                placeholder='Autogenerated'
                                style={{ width: '300px', height: '30px', paddingLeft: '10px', backgroundColor: '#d0d1df', fontWeight: '500', border: 'none' }}
                                readOnly

                            />
                        </FormControl>

                        <FormControl>
                            <FormLabel sx={{ fontSize: '14px', fontWeight: '600', color: '#6b6b6b', mb: '10px' }}>Description <span style={{ color: 'red' }}>*</span></FormLabel>

                            <input
                                placeholder='Enter the description for module'
                                style={{ width: '300px', height: '30px', paddingLeft: '10px' }}
                            />
                        </FormControl>
                    </Box>

                    <Box p={2} mt={'20px'}>
                        <Typography fontSize={'16px'} fontWeight={'600'} color={'#6b6b6b'} mb={0.5}>Module Template <span style={{ color: 'red' }}>*</span></Typography>
                        <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'}>Choose a existing template and modify, configure as you like</Typography>


                        <Select
                            sx={{ width: '300px', height: '40px', mt: '10px' }}
                        >


                            <MenuItem value="lead">Lead</MenuItem>
                            <MenuItem value="patner">Patner</MenuItem>

                        </Select>
                    </Box>


                </Box>
            </Drawer>
        </>
    )
}
