import React from 'react';
import { Box, Container, Typography, Link, Divider } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: (theme) =>
          theme.palette.mode === 'light'
            ? theme.palette.grey[200]
            : theme.palette.grey[800],
        p: 3,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography variant="body2" color="text.secondary" align="center">
            {'© '}
            {new Date().getFullYear()}
            {' Microbuses SCZ. Todos los derechos reservados.'}
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, mt: { xs: 2, md: 0 } }}>
            <Link
              component={RouterLink}
              to="/sobre-nosotros"
              variant="body2"
              color="text.secondary"
              underline="hover"
            >
              Sobre Nosotros
            </Link>
            <Divider orientation="vertical" flexItem />
            <Link
              component={RouterLink}
              to="/terminos"
              variant="body2"
              color="text.secondary"
              underline="hover"
            >
              Términos de Uso
            </Link>
            <Divider orientation="vertical" flexItem />
            <Link
              component={RouterLink}
              to="/privacidad"
              variant="body2"
              color="text.secondary"
              underline="hover"
            >
              Política de Privacidad
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
