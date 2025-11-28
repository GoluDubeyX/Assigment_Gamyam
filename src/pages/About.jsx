import React from 'react';
import {
  Typography,
  Card,
  CardContent,
  Box,
  Grid,
  Chip
} from '@mui/material';
import {
  Store as StoreIcon,
  Group as GroupIcon,
  Code as CodeIcon
} from '@mui/icons-material';

function About() {
  const features = [
    {
      icon: <StoreIcon color="primary" />,
      title: 'Product Management',
      description: 'Comprehensive product management system with add, edit, delete, and search functionality.'
    },
    {
      icon: <GroupIcon color="primary" />,
      title: 'User Friendly',
      description: 'Intuitive interface with both list and card views for better user experience.'
    },
    {
      icon: <CodeIcon color="primary" />,
      title: 'Modern Tech Stack',
      description: 'Built with React, Redux, Material-UI, and React Router for a modern web experience.'
    }
  ];

  const techStack = [
    'React.js',
    'Redux Toolkit',
    'Material-UI',
    'React Router',
    'REST API',
    'Local Storage'
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        About Product Manager
      </Typography>
      
      <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
        A modern product management application built with cutting-edge technologies 
        to provide seamless user experience and robust functionality.
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {features.map((feature, index) => (
          <Grid item key={index} size={{ xs: 12, md: 4 }}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Box sx={{ fontSize: 48, mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Technology Stack
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {techStack.map((tech, index) => (
              <Chip key={index} label={tech} color="primary" variant="outlined" />
            ))}
          </Box>
        </CardContent>
      </Card>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" color="primary">
                100+
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Products Managed
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" color="primary">
                20+
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Categories
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" color="primary">
                24/7
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Availability
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default About;