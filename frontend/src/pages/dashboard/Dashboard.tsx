import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import { Event, People, Restaurant, TrendingUp } from '@mui/icons-material';

export const Dashboard = () => {
  const stats = [
    { title: 'Eventos este mes', value: '24', icon: <Event />, color: '#3498DB' },
    { title: 'Clientes activos', value: '156', icon: <People />, color: '#27AE60' },
    { title: 'Menús creados', value: '48', icon: <Restaurant />, color: '#E67E22' },
    { title: 'Ingresos del mes', value: '€45,230', icon: <TrendingUp />, color: '#9B59B6' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Resumen de la actividad de tu negocio
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.title}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      backgroundColor: stat.color,
                      color: 'white',
                      borderRadius: 2,
                      p: 1,
                      display: 'flex',
                      mr: 2,
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Typography variant="h4" fontWeight="bold">
                    {stat.value}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {stat.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Próximos Eventos
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Lista de eventos programados para las próximas semanas...
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Tareas Pendientes
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tareas importantes que requieren atención...
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
