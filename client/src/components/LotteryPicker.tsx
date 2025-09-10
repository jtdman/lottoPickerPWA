import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Container,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  AppBar,
  Toolbar,
} from '@mui/material'
import type { SelectChangeEvent } from '@mui/material/Select'
import { LOTTERY_GAMES, QUANTITY_OPTIONS } from '../types/lottery'
import {
  generateSinglePick,
  sleep,
  getRandomIntInRange,
} from '../utils/lottery'
import { NumberDisplay } from './NumberDisplay'
import { WhyBetterModal } from './WhyBetterModal'
import { AboutModal } from './AboutModal'
import { ContactModal } from './ContactModal'
import { AdBanner } from './AdBanner'
import { Logo } from './Logo'
import { JackpotDisplay } from './JackpotDisplay'

export const LotteryPicker: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState<string>('')
  const [quantity, setQuantity] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [whyBetterModalOpen, setWhyBetterModalOpen] = useState(false)
  const [aboutModalOpen, setAboutModalOpen] = useState(false)
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [results, setResults] = useState<
    Array<{ id: number; main: number[]; powerball: number; step: string }>
  >([])

  const handleGameChange = (event: SelectChangeEvent) => {
    setSelectedGame(event.target.value)
  }

  const handleQuantityChange = (event: SelectChangeEvent) => {
    setQuantity(event.target.value)
  }

  const handleGenerateNumbers = async () => {
    if (!selectedGame || !quantity) return

    const game = LOTTERY_GAMES.find((g) => g.id === selectedGame)
    if (!game) return

    setIsGenerating(true)
    setResults([])

    const numQuantity = Number(quantity)
    for (let i = 0; i < numQuantity; i++) {
      const pickId = i

      setResults((prev) => [
        ...prev,
        {
          id: pickId,
          main: [],
          powerball: 0,
          step: 'Picking random count...',
        },
      ])

      await sleep(300)

      setResults((prev) =>
        prev.map((result) =>
          result.id === pickId
            ? { ...result, step: 'Generating 100 picks...' }
            : result
        )
      )

      await sleep(500)

      const batchPicks = []
      for (let j = 0; j < 100; j++) {
        batchPicks.push(generateSinglePick(game.pick5Max, game.pick1Max))
      }

      const selectedPickIndex = getRandomIntInRange(0, 99)
      const selectedPick = batchPicks[selectedPickIndex]

      setResults((prev) =>
        prev.map((result) =>
          result.id === pickId
            ? {
                ...result,
                step: `Selecting pick #${selectedPickIndex + 1} of 100...`,
              }
            : result
        )
      )

      await sleep(500)

      setResults((prev) =>
        prev.map((result) =>
          result.id === pickId
            ? {
                ...result,
                main: selectedPick.main,
                powerball: selectedPick.powerball,
                step: `Generated 100 picks → Selected #${
                  selectedPickIndex + 1
                }`,
              }
            : result
        )
      )
    }

    setIsGenerating(false)
  }

  return (
    <>
      <AppBar
        position='fixed'
        sx={{ bgcolor: '#f0f0f0', color: '#000', top: 0, zIndex: 1100 }}
      >
        <Toolbar sx={{ minHeight: { xs: '48px', sm: '56px' }, py: { xs: 0.25, sm: 0.5 } }}>
          <Box component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <Box sx={{ 
              '& svg': { 
                width: { xs: 200, sm: 240, md: 260 }, 
                height: { xs: 40, sm: 48, md: 52 },
                maxWidth: '100%'
              } 
            }}>
              <Logo />
            </Box>
          </Box>
          <Typography 
            variant='body1' 
            sx={{ 
              mr: 2, 
              cursor: 'pointer', 
              '&:hover': { textDecoration: 'underline' } 
            }}
            onClick={() => setAboutModalOpen(true)}
          >
            About
          </Typography>
          <Typography 
            variant='body1' 
            sx={{ 
              mr: 2, 
              cursor: 'pointer', 
              '&:hover': { textDecoration: 'underline' } 
            }}
            onClick={() => setContactModalOpen(true)}
          >
            Contact
          </Typography>
          <Typography
            variant='body1'
            sx={{
              cursor: 'pointer',
              '&:hover': {
                color: 'primary.main',
                textDecoration: 'underline',
              },
            }}
            onClick={() => setWhyBetterModalOpen(true)}
          >
            Why Better?
          </Typography>
        </Toolbar>
      </AppBar>


      <Container maxWidth='lg' sx={{ pt: { xs: 8, sm: 10 }, minHeight: '100vh' }}>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{ width: '200px', display: { xs: 'none', md: 'block' } }}>
            <AdBanner
              slot='left-sidebar-ad'
              width='100%'
              height={400}
              format='vertical'
            />
          </Box>

          <Box sx={{ flex: 1, minWidth: { xs: '100%', md: '400px' } }}>
            <Box sx={{ mb: 3 }}>
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  flexWrap: 'wrap',
                  alignItems: 'end',
                }}
              >
                <Box sx={{ flex: 1, minWidth: '200px' }}>
                  <FormControl fullWidth>
                    <InputLabel id='game-select-label'>Select Game</InputLabel>
                    <Select
                      labelId='game-select-label'
                      value={selectedGame}
                      label='Select Game'
                      onChange={handleGameChange}
                    >
                      {LOTTERY_GAMES.map((game) => (
                        <MenuItem key={game.id} value={game.id}>
                          {game.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>

                <Box sx={{ flex: 1, minWidth: '200px' }}>
                  <FormControl fullWidth>
                    <InputLabel id='quantity-select-label'>
                      How Many?
                    </InputLabel>
                    <Select
                      labelId='quantity-select-label'
                      value={quantity}
                      label='How Many?'
                      onChange={handleQuantityChange}
                    >
                      {QUANTITY_OPTIONS.map((option) => (
                        <MenuItem key={option} value={option.toString()}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>

                <Box sx={{ flex: 1, minWidth: '200px' }}>
                  <Button
                    variant='contained'
                    fullWidth
                    onClick={handleGenerateNumbers}
                    disabled={!selectedGame || !quantity || isGenerating}
                    sx={{ height: 56 }}
                  >
                    Get Picks!
                  </Button>
                </Box>
              </Box>
            </Box>

            <Box>
              {results.map((result, index) => (
                <NumberDisplay
                  key={result.id}
                  pickLetter={['A', 'B', 'C', 'D', 'E'][index % 5]}
                  numbers={result.main}
                  powerball={result.powerball}
                  step={result.step}
                  isComplete={result.main.length > 0}
                />
              ))}
            </Box>
          </Box>

          <Box sx={{ width: '200px', display: { xs: 'none', md: 'block' } }}>
            <AdBanner
              slot='right-sidebar-ad'
              width='100%'
              height={400}
              format='vertical'
            />
          </Box>
        </Box>
      </Container>

      <WhyBetterModal
        open={whyBetterModalOpen}
        onClose={() => setWhyBetterModalOpen(false)}
      />
      
      <AboutModal
        open={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
      />
      
      <ContactModal
        open={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
      
      {/* Footer */}
      <Box sx={{ bgcolor: 'grey.100', py: 3, mt: 6 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, flexWrap: 'wrap' }}>
            <Typography 
              variant='body2' 
              component={Link} 
              to="/privacy" 
              sx={{ textDecoration: 'none', color: 'text.secondary', '&:hover': { textDecoration: 'underline' } }}
            >
              Privacy Policy
            </Typography>
            <Typography 
              variant='body2' 
              component={Link} 
              to="/terms" 
              sx={{ textDecoration: 'none', color: 'text.secondary', '&:hover': { textDecoration: 'underline' } }}
            >
              Terms of Service
            </Typography>
            <Typography 
              variant='body2' 
              sx={{ 
                cursor: 'pointer', 
                color: 'text.secondary', 
                '&:hover': { textDecoration: 'underline' } 
              }}
              onClick={() => setAboutModalOpen(true)}
            >
              About
            </Typography>
            <Typography 
              variant='body2' 
              sx={{ 
                cursor: 'pointer', 
                color: 'text.secondary', 
                '&:hover': { textDecoration: 'underline' } 
              }}
              onClick={() => setContactModalOpen(true)}
            >
              Contact
            </Typography>
          </Box>
          <Typography variant='body2' color='text.secondary' align='center' sx={{ mt: 2 }}>
            © 2025 Better Lotto Pick. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </>
  )
}
