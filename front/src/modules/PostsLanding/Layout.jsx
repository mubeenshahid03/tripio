import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Box, Container, AppBar, Toolbar, Typography, Button, useTheme, useMediaQuery } from '@mui/material';
import { BookOpen, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Layout = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <AppBar position="sticky" elevation={0}>
                <Toolbar sx={{
                    justifyContent: 'space-between',
                    px: { xs: 2, sm: 4 },
                    py: 1
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <BookOpen size={24} />
                        {/* <Typography
                            variant={isMobile ? 'h6' : 'h5'}
                            component="a"
                            href="/"
                            sx={{
                                fontWeight: 700,
                                letterSpacing: '0.05rem',
                                color: 'inherit',
                                textDecoration: 'none',
                            }}
                        >
                           Tripio Post
                        </Typography> */}
                    </Box>
                    <Button
                        onClick={(()=>{
                            navigate("/admin")
                        })}
                        variant="outlined-blue-black"
                        color="secondary"
                        startIcon={<Plus size={20} />}
                        sx={{
                            borderRadius: '20px',
                            textTransform: 'none',
                            px: 3,
                        }}
                    >
                        New Post
                    </Button>
                </Toolbar>
            </AppBar>
            <Container maxWidth="xl" component="main" sx={{ flexGrow: 1, py: 4 }}>
                <Outlet />
            </Container>
            <Box
                component="footer"
                sx={{
                    py: 3,
                    px: 2,
                    mt: 'auto',
                    backgroundColor: theme.palette.grey[100],
                    borderTop: `1px solid ${theme.palette.divider}`,
                }}
            >
                <Container maxWidth="lg">
                    <Typography variant="body2" color="text.secondary" align="center">
                        © {new Date().getFullYear()} Tripio. All rights reserved.
                    </Typography>
                </Container>
            </Box>
        </Box>
    );
};

export default Layout;