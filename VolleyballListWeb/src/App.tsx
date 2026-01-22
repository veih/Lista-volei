import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Paper, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem, ListItemText, ListItemSecondaryAction, IconButton, Grid, Card, CardContent, ThemeProvider } from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon, SwapHoriz as SwapIcon, SportsVolleyball as VolleyballIcon } from '@mui/icons-material';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import darkTheme from './theme';

interface Player {
  id: string;
  name: string;
  eventDate?: string;
  listType: 'main' | 'waiting';
  createdAt: Date;
}

const VolleyballListApp: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [name, setName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [listType, setListType] = useState<'main' | 'waiting'>('main');

  // Load players from localStorage on component mount
  useEffect(() => {
    const savedPlayers = localStorage.getItem('volleyballPlayers');
    if (savedPlayers) {
      try {
        const parsedPlayers: any[] = JSON.parse(savedPlayers);
        // Convert createdAt strings back to Date objects and ensure proper typing
        const playersWithDates: Player[] = parsedPlayers.map((player) => ({
          ...player,
          listType: player.listType as 'main' | 'waiting',
          createdAt: new Date(player.createdAt)
        }));
        setPlayers(playersWithDates);
      } catch (error) {
        console.error('Error parsing saved players:', error);
      }
    }
  }, []);

  // Save players to localStorage whenever players change
  useEffect(() => {
    localStorage.setItem('volleyballPlayers', JSON.stringify(players));
  }, [players]);

  const handleSubmit = () => {
    if (!name.trim()) {
      alert('Por favor, informe o nome do jogador');
      return;
    }

    if (listType === 'main' && !eventDate) {
      alert('Por favor, informe a data do evento');
      return;
    }

    const newPlayer: Player = {
      id: Date.now().toString(),
      name: name.trim(),
      eventDate: listType === 'main' ? eventDate : undefined,
      listType,
      createdAt: new Date()
    };

    setPlayers([...players, newPlayer]);
    handleCloseDialog();
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setName('');
    setEventDate('');
    setListType('main');
  };

  const removePlayer = (playerId: string) => {
    if (window.confirm('Tem certeza que deseja remover este jogador?')) {
      setPlayers(players.filter(player => player.id !== playerId));
    }
  };

  const movePlayerToList = (playerId: string, currentList: 'main' | 'waiting') => {
    const newList = currentList === 'main' ? 'waiting' : 'main';
    const action = currentList === 'main' ? 'mover para lista de espera' : 'mover para lista principal';
    
    if (window.confirm(`Tem certeza que deseja ${action} este jogador?`)) {
      setPlayers(players.map(player => {
        if (player.id === playerId) {
          const updatedPlayer: Player = { 
            ...player, 
            listType: newList,
            eventDate: newList === 'main' ? new Date().toISOString().split('T')[0] : undefined
          };
          return updatedPlayer;
        }
        return player;
      }));
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
    } catch {
      return dateString;
    }
  };

  const mainPlayers = players.filter(player => player.listType === 'main');
  const waitingPlayers = players.filter(player => player.listType === 'waiting');

  return (
    <ThemeProvider theme={darkTheme}>
      <Container maxWidth="sm" sx={{ py: 2 }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <VolleyballIcon sx={{ fontSize: 60, color: 'primary.main', mb: 1 }} />
          <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Lista de Vôlei
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Gerencie sua lista de jogadores e lista de espera
          </Typography>
        </Box>

      {/* Stats Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 6 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" color="primary" sx={{ fontWeight: 'bold' }}>
                {mainPlayers.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Lista Principal
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 6 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" color="secondary" sx={{ fontWeight: 'bold' }}>
                {waitingPlayers.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Lista de Espera
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add Player Button */}
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
          size="large"
          fullWidth
          sx={{ py: 1.5 }}
        >
          Adicionar Jogador
        </Button>
      </Box>

      {/* Lists */}
      <Paper sx={{ mb: 2 }}>
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            📋 Lista Principal ({mainPlayers.length})
          </Typography>
        </Box>
        <List>
          {mainPlayers.length === 0 ? (
            <ListItem>
              <ListItemText 
                primary="Nenhum jogador na lista principal" 
                secondary="Adicione jogadores para começar"
                sx={{ textAlign: 'center', py: 3 }}
              />
            </ListItem>
          ) : (
            mainPlayers.map((player) => (
              <ListItem key={player.id} divider>
                <ListItemText
                  primary={
                    <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                      {player.name}
                    </Typography>
                  }
                  secondary={
                    <>
                      {player.eventDate && (
                        <Typography variant="body2" color="text.secondary">
                          📅 {formatDate(player.eventDate)}
                        </Typography>
                      )}
                    </>
                  }
                />
                <ListItemSecondaryAction>
                  <IconButton 
                    edge="end" 
                    onClick={() => movePlayerToList(player.id, 'main')}
                    sx={{ mr: 1 }}
                  >
                    <SwapIcon />
                  </IconButton>
                  <IconButton 
                    edge="end" 
                    onClick={() => removePlayer(player.id)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))
          )}
        </List>
      </Paper>

      <Paper>
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            ⏳ Lista de Espera ({waitingPlayers.length})
          </Typography>
        </Box>
        <List>
          {waitingPlayers.length === 0 ? (
            <ListItem>
              <ListItemText 
                primary="Nenhum jogador na lista de espera" 
                secondary="Movimente jogadores da lista principal ou adicione novos"
                sx={{ textAlign: 'center', py: 3 }}
              />
            </ListItem>
          ) : (
            waitingPlayers.map((player) => (
              <ListItem key={player.id} divider>
                <ListItemText
                  primary={
                    <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                      {player.name}
                    </Typography>
                  }
                />
                <ListItemSecondaryAction>
                  <IconButton 
                    edge="end" 
                    onClick={() => movePlayerToList(player.id, 'waiting')}
                    sx={{ mr: 1 }}
                  >
                    <SwapIcon />
                  </IconButton>
                  <IconButton 
                    edge="end" 
                    onClick={() => removePlayer(player.id)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))
          )}
        </List>
      </Paper>

      {/* Add Player Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>Adicionar Novo Jogador</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Nome do Jogador"
            fullWidth
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={{ mb: 2 }}
          />
          
          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <Button
              variant={listType === 'main' ? 'contained' : 'outlined'}
              onClick={() => setListType('main')}
              fullWidth
            >
              Lista Principal
            </Button>
            <Button
              variant={listType === 'waiting' ? 'contained' : 'outlined'}
              onClick={() => setListType('waiting')}
              fullWidth
            >
              Lista de Espera
            </Button>
          </Box>

          {listType === 'main' && (
            <TextField
              margin="dense"
              label="Data do Evento"
              type="date"
              fullWidth
              variant="outlined"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button onClick={handleSubmit} variant="contained">Adicionar</Button>
        </DialogActions>
      </Dialog>
    </Container>
    </ThemeProvider>
  );
};

export default VolleyballListApp;