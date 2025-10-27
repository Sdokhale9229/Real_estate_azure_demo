import React from 'react'
import { theme } from '../common_component/Theme'
import { Link } from 'react-router-dom'
import {
    // Accordion,
    // AccordionDetails,
    // AccordionSummary,
    ListItem,
    ListItemIcon,
    Typography
} from '@mui/material'


export default function MainLink({
    to,
    linkClik,
    isActive,
    Icon,
    Name,
    // MenuIcon,
    // submenu
}) {

    return (
        <>

            <Link to={to} style={{ textDecoration: 'none' }}>
                <ListItem
                    sx={{
                        bgcolor: isActive(to) ? '#fff' : 'transparent',
                        width: '95%',
                        borderTopRightRadius: '20px',
                        borderBottomRightRadius: '20px',
                        
                        

                    }}
                    onClick={linkClik}
                >
                    <ListItemIcon>
                        <Icon style={{ color: isActive(to) ? '#000' : theme.color, fontSize: '18px' }} />
                    </ListItemIcon>
                    <Typography fontSize={'14px'} sx={{ cursor: 'pointer', whiteSpace: 'nowrap', color: isActive(to) ? '#000' : theme.color }}>{Name}</Typography>
                </ListItem>
            </Link>




            {/* <Accordion
                sx={{ bgcolor: theme.background, cursor: 'pointer', color: theme.color }}
            >
                <AccordionSummary
                    expandIcon={<MenuIcon sx={{ cursor: 'pointer', color: theme.color }} />}
                >
                    <Icon sx={{ paddingRight: 5 }} style={{ color: theme.color, fontSize: '18px' }} />

                    <Typography fontSize={'14px'} sx={{ cursor: 'pointer', color: theme.color }}>{Name}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ borderRadius: '8px', width: '80%', }}>

                    {Array.isArray(submenu) && submenu.map((submenuData, index) => (

                        <Link key={index} to={submenuData.to} style={{ textDecoration: 'none' }}>
                            <ListItem
                                sx={{
                                    bgcolor: 'transparent',
                                    width: '95%',
                                    marginBottom: '2px'
                                }}
                                onClick={submenuData.MenulinkClik}
                            >
                                <Typography fontSize={'12px'} fontWeight={'500'} sx={{ cursor: 'pointer', color: theme.color, paddingLeft: 5, }}>{submenuData.MenuName}</Typography>

                            </ListItem>
                        </Link>
                    ))}

                </AccordionDetails>
            </Accordion> */}



        </>
    )
}
